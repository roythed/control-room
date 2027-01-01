// Builds the Windows and Mac programs from the same site files. Run from the app folder with NODE_PATH pointing at the packager.
const {packager} = require('@electron/packager'), {flipFuses, FuseVersion: V, FuseV1Options: F} = require('@electron/fuses'), fs = require('fs'), path = require('path');
(async () => {
  const src = '/tmp/dk', v = JSON.parse(require('child_process').execSync(`node -e "global.self={};require('${process.cwd()}/site/version.js');console.log(JSON.stringify(self.APP))"`)).version;
  fs.rmSync(src, {recursive: true, force: true}); fs.mkdirSync(src); for (const f of ['main.js', 'preload.js', 'icon.png']) fs.copyFileSync('desktop/' + f, src + '/' + f);
  fs.writeFileSync(src + '/package.json', JSON.stringify({...JSON.parse(fs.readFileSync('desktop/package.json')), version: v + '.0.0'})); fs.cpSync('site', src + '/site', {recursive: true});
  const base = {dir: src, out: '/tmp/out', overwrite: true, name: 'Control Room', electronVersion: '45.8.3', asar: false, prune: false, appCopyright: 'Roy Dgany', quiet: true, appBundleId: 'local.hederbakara.app', appCategoryType: 'public.app-category.education', darwinDarkModeSupport: true};
  for (const [platform, arch, icon] of [['win32', 'x64', '/tmp/icon.ico'], ['darwin', 'arm64', '/tmp/icon.icns'], ['darwin', 'x64', '/tmp/icon.icns'], ['linux', 'x64']]) {
    if (process.argv[2] && !process.argv.slice(2).includes(platform)) continue;
    const [d] = await packager({...base, platform, arch, icon, win32metadata: {CompanyName: 'Roy Dgany', FileDescription: 'Control Room', ProductName: 'Control Room'}});
    const exe = path.join(d, platform === 'darwin' ? 'Control Room.app' : platform === 'win32' ? 'Control Room.exe' : 'Control Room');
    await flipFuses(exe, {version: V.V1, resetAdHocDarwinSignature: false, [F.RunAsNode]: false, [F.EnableNodeOptionsEnvironmentVariable]: false, [F.EnableNodeCliInspectArguments]: false, [F.GrantFileProtocolExtraPrivileges]: false});
    if (platform !== 'darwin') for (const f of fs.readdirSync(d + '/locales')) if (!/^(he|en-US)\.pak$/.test(f)) fs.unlinkSync(d + '/locales/' + f); 
    console.log(d);
  }
})().catch(e => { console.error(e); process.exit(1); });
