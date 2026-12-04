#!/usr/bin/env python3
"""Package the app for LG webOS TVs as an .ipk (same layout ares-package makes).

An .ipk is an ar archive with debian-binary, control.tar.gz and data.tar.gz.
The app files go to usr/palm/applications/<id>/ inside data.tar.gz.
"""
import io, json, os, sys, tarfile, time

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
web = os.path.join(root, 'ApnuTV')
info = json.load(open(os.path.join(here, 'appinfo.json')))
app_id, version = info['id'], info['version']
out = os.path.join(root, '%s_%s_all.ipk' % (app_id, version))
now = int(time.time())

# What goes into the app: the same files as the Samsung .wgt, minus Tizen and website-only files.
FILES = ['index.html', 'icon.png', 'css', 'js']
SKIP = {'.DS_Store'}

def add_bytes(tar, name, data, mode=0o644):
    ti = tarfile.TarInfo(name); ti.size = len(data); ti.mtime = now; ti.mode = mode
    ti.uid = ti.gid = 0; ti.uname = ti.gname = 'root'
    tar.addfile(ti, io.BytesIO(data))

def add_dir(tar, name):
    ti = tarfile.TarInfo(name); ti.type = tarfile.DIRTYPE; ti.mtime = now; ti.mode = 0o755
    ti.uid = ti.gid = 0; ti.uname = ti.gname = 'root'
    tar.addfile(ti)

def targz(fill):
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode='w:gz', format=tarfile.GNU_FORMAT) as tar:
        fill(tar)
    return buf.getvalue()

app_dir = 'usr/palm/applications/%s/' % app_id
pkg_dir = 'usr/palm/packages/%s/' % app_id
size = [0]

def data(tar):
    for d in ['usr/', 'usr/palm/', 'usr/palm/applications/', app_dir, 'usr/palm/packages/', pkg_dir]:
        add_dir(tar, './' + d)
    add_bytes(tar, './' + app_dir + 'appinfo.json', open(os.path.join(here, 'appinfo.json'), 'rb').read())
    for icon in ('icon80.png', 'icon130.png'):
        add_bytes(tar, './' + app_dir + icon, open(os.path.join(here, icon), 'rb').read())
    for top in FILES:
        src = os.path.join(web, top)
        if os.path.isfile(src):
            b = open(src, 'rb').read(); size[0] += len(b)
            add_bytes(tar, './' + app_dir + top, b)
            continue
        for dirpath, dirs, files in os.walk(src):
            dirs.sort()
            rel = os.path.relpath(dirpath, web)
            add_dir(tar, './' + app_dir + rel + '/')
            for f in sorted(files):
                if f in SKIP: continue
                b = open(os.path.join(dirpath, f), 'rb').read(); size[0] += len(b)
                add_bytes(tar, './' + app_dir + rel + '/' + f, b)
    pkginfo = {'app': app_id, 'id': app_id, 'loc_name': info['title'], 'package_format_version': 2,
               'vendor': info['vendor'], 'version': version}
    add_bytes(tar, './' + pkg_dir + 'packageinfo.json', json.dumps(pkginfo, indent=4).encode())

data_gz = targz(data)
control = ('Package: %s\nVersion: %s\nSection: misc\nPriority: optional\nArchitecture: all\n'
           'Installed-Size: %d\nMaintainer: N/A <nobody@example.com>\nDescription: %s\n'
           'webOS-Package-Format-Version: 2\nwebOS-Packager-Version: x.y.x\n') % (
    app_id, version, size[0] // 1024 + 1, info['title'])
control_gz = targz(lambda tar: add_bytes(tar, './control', control.encode()))

def ar_member(name, data):
    hdr = '%-16s%-12d%-6d%-6d%-8s%-10d`\n' % (name, now, 0, 0, '100644', len(data))
    assert len(hdr) == 60
    return hdr.encode() + data + (b'\n' if len(data) % 2 else b'')

with open(out, 'wb') as f:
    f.write(b'!<arch>\n')
    f.write(ar_member('debian-binary', b'2.0\n'))
    f.write(ar_member('control.tar.gz', control_gz))
    f.write(ar_member('data.tar.gz', data_gz))
print('Built ' + os.path.basename(out))
