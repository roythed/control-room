package local.hederbakara.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;

/** Dedicated window for the app. Pages come only from inside the app; nothing else can reach the storage bridge. */
public class Main extends Activity {
  static final String HOST = "heder-bakara.invalid", ORIGIN = "https://" + HOST + "/"; // reserved name, can never exist on the internet
  static final int PICK = 1, SAVE = 2;
  WebView web; ValueCallback<Uri[]> picking; byte[] saving; boolean openAfter; File site, data;

  static byte[] all(InputStream in) throws IOException {
    try { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536]; int n; while ((n = in.read(b)) > 0) o.write(b, 0, n); return o.toByteArray(); } finally { in.close(); }
  }
  static void put(File f, byte[] b) throws IOException {
    File d = f.getParentFile(); if (!d.isDirectory() && !d.mkdirs()) throw new IOException("dir");
    File t = new File(f.getPath() + ".tmp"); FileOutputStream o = new FileOutputStream(t); try { o.write(b); o.getFD().sync(); } finally { o.close(); }
    if (!t.renameTo(f)) throw new IOException("rename");
  }
  static boolean ok(String p) { return p != null && p.matches("[\\w-][\\w.-]*(/[\\w-][\\w.-]*)?"); }
  /** Progress goes to data/, updates to site/. Nothing else can be named. */
  File where(String p) {
    if (!ok(p)) return null;
    if (p.startsWith("data/")) return p.matches("data/progress\\.(css|js)") ? new File(data, p.substring(5)) : null;
    return new File(site, p);
  }
  byte[] page(String p) throws IOException { File f = new File(site, p); return f.isFile() ? all(new FileInputStream(f)) : all(getAssets().open("site/" + p)); }
  static void wipe(File f) { File[] l = f.listFiles(); if (l != null) for (File x : l) wipe(x); f.delete(); }

  public class Bridge {
    @JavascriptInterface public String read(String p) { try { File f = where(p); return f == null || !f.isFile() ? null : new String(all(new FileInputStream(f)), "UTF-8"); } catch (Exception e) { return null; } }
    @JavascriptInterface public boolean write(String p, String b64) { try { File f = where(p); if (f == null) return false; put(f, Base64.decode(b64, Base64.DEFAULT)); return true; } catch (Exception e) { return false; } }
    @JavascriptInterface public void save(final String name, final String text) {
      runOnUiThread(new Runnable() { public void run() { try { ask(ok(name) ? name : "progress.json", "application/json", text.getBytes("UTF-8"), false); } catch (Exception e) { say("השמירה נכשלה", "Saving failed"); } } });
    }
  }
  void say(String he, String en) { Toast.makeText(this, Locale.getDefault().getLanguage().matches("iw|he") ? he : en, Toast.LENGTH_LONG).show(); }
  void ask(String name, String type, byte[] b, boolean open) {
    saving = b; openAfter = open;
    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT); i.addCategory(Intent.CATEGORY_OPENABLE); i.setType(type); i.putExtra(Intent.EXTRA_TITLE, name);
    try { startActivityForResult(i, SAVE); } catch (Exception e) { say("לא נמצאה אפליקציית קבצים", "No files app was found"); }
  }

  @Override protected void onCreate(Bundle st) {
    super.onCreate(st); site = new File(getFilesDir(), "site"); data = new File(getFilesDir(), "data");
    try { // a newer APK replaces older downloaded updates, but keeps the server settings
      String v = "" + getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; File m = new File(getFilesDir(), "base"); String was = m.isFile() ? new String(all(new FileInputStream(m)), "UTF-8") : "";
      if (!was.equals(v)) { File c = new File(site, "config.js"); byte[] cfg = c.isFile() ? all(new FileInputStream(c)) : null; wipe(site); if (cfg != null) put(c, cfg); put(m, v.getBytes("UTF-8")); }
    } catch (Exception e) { }
    web = new WebView(this); web.setBackgroundColor(0xff00454d); web.setFitsSystemWindows(true); setContentView(web); bars();
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setAllowFileAccess(false); s.setSupportMultipleWindows(false); s.setTextZoom((int) (100 * getResources().getConfiguration().fontScale));
    web.addJavascriptInterface(new Bridge(), "HB");
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest r) {
        Uri u = r.getUrl(); if (!HOST.equals(u.getHost())) return null;
        String p = u.getPath() == null || u.getPath().length() < 2 ? "index.html" : u.getPath().substring(1); Map<String, String> h = new HashMap<String, String>(); h.put("Cache-Control", "no-store"); h.put("X-Content-Type-Options", "nosniff");
        try { if (!ok(p) || p.startsWith("data/")) throw new IOException(); return new WebResourceResponse(type(p), p.matches(".*\\.(html|js|css|json|webmanifest)") ? "utf-8" : null, 200, "OK", h, new ByteArrayInputStream(page(p))); }
        catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0])); }
      }
      @Override public boolean shouldOverrideUrlLoading(WebView w, String url) {
        if (url.equals(ORIGIN + "manual.pdf")) { try { ask("control-room-guide.pdf", "application/pdf", page("manual.pdf"), true); } catch (IOException e) { say("המדריך לא נמצא", "The guide was not found"); } return true; }
        if (url.startsWith(ORIGIN)) return false;
        if (url.startsWith("https://")) try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
        return true;
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (picking != null) picking.onReceiveValue(null); picking = cb; Intent i = new Intent(Intent.ACTION_GET_CONTENT); i.addCategory(Intent.CATEGORY_OPENABLE); i.setType("*/*");
        try { startActivityForResult(i, PICK); return true; } catch (Exception e) { picking = null; say("לא נמצאה אפליקציית קבצים", "No files app was found"); return false; }
      }
    });
    if (st == null || web.restoreState(st) == null) web.loadUrl(ORIGIN + "index.html");
  }
  static String type(String p) { return p.endsWith(".html") ? "text/html" : p.endsWith(".js") ? "text/javascript" : p.endsWith(".css") ? "text/css" : p.endsWith(".png") ? "image/png" : p.endsWith(".woff2") ? "font/woff2" : p.endsWith(".pdf") ? "application/pdf" : "application/json"; }
  @Override protected void onActivityResult(int q, int r, Intent i) {
    Uri u = r == RESULT_OK && i != null ? i.getData() : null;
    if (q == PICK && picking != null) { picking.onReceiveValue(u == null ? null : new Uri[]{u}); picking = null; }
    if (q == SAVE && saving != null) {
      if (u != null) try { OutputStream o = getContentResolver().openOutputStream(u); try { o.write(saving); } finally { o.close(); } say("הקובץ נשמר", "The file was saved"); if (openAfter) startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(u, "application/pdf").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)); } catch (Exception e) { if (!openAfter) say("השמירה נכשלה", "Saving failed"); }
      saving = null;
    }
  }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
  /** Android's own Back: first the app decides (previous screen, open window), and from its home screen it is minimised, still running. */
  void back() {
    web.evaluateJavascript("!!(window.onBack && window.onBack())", new ValueCallback<String>() { public void onReceiveValue(String v) { if (!"true".equals(v)) moveTaskToBack(true); } });
  }
  @Override public void onBackPressed() { back(); }
  /** Keeps the system navigation bar visible, in the colours of the page, and never over the content. */
  void bars() {
    boolean dark = (getResources().getConfiguration().uiMode & 48) == 32; int f = 0; // UI_MODE_NIGHT_MASK, UI_MODE_NIGHT_YES
    getWindow().clearFlags(1024 | 134217728); // FULLSCREEN, TRANSLUCENT_NAVIGATION
    getWindow().addFlags(Integer.MIN_VALUE); // DRAWS_SYSTEM_BAR_BACKGROUNDS
    if (Build.VERSION.SDK_INT >= 26) { getWindow().setNavigationBarColor(dark ? 0xff04191c : 0xffffffff); if (!dark) f = 16; } // LIGHT_NAVIGATION_BAR
    getWindow().getDecorView().setSystemUiVisibility(f);
  }
  @Override public void onWindowFocusChanged(boolean on) { super.onWindowFocusChanged(on); if (on) bars(); }
}
