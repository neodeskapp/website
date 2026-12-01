---
title: SELinux unter Linux
description: Was du tust, wenn SELinux verhindert, dass sich andere mit NeoDesk mit einem Linux-Computer verbinden.
order: 5
---

Auf Distributionen, die SELinux einschalten, etwa Fedora, RHEL, Rocky Linux
und AlmaLinux, sagt die Startseite von NeoDesk: **SELinux ist auf diesem
Computer eingeschaltet. Es kann verhindern, dass andere sich mit NeoDesk
Desktop verbinden.** Die Karte sagt nur, dass SELinux an ist; ihr Schließen-Knopf
blendet sie dauerhaft aus. Wenn sich niemand verbinden kann oder kein Bild
kommt, sieh nach, ob SELinux NeoDesk blockiert hat.

## Nachsehen, ob SELinux NeoDesk blockiert hat {#check}

Liste auf, was SELinux NeoDesk zuletzt verweigert hat:

```bash
sudo ausearch -m avc -ts recent -c neodesk
```

Keine Einträge: SELinux ist nicht die Ursache. Um sicherzugehen, schalte es
für einen Versuch in den permissiven Modus, verbinde dich noch einmal und
schalte es wieder ein:

```bash
sudo setenforce 0
# noch einmal mit diesem Computer verbinden
sudo setenforce 1
```

## Erlauben, was NeoDesk braucht {#allow}

Stehen Einträge in der Liste, mach daraus ein lokales Richtlinienmodul und
lade es. `audit2allow` steckt im Paket `policycoreutils-python-utils`.

```bash
sudo ausearch -m avc -c neodesk --raw | audit2allow -M neodesk-local
sudo semodule -i neodesk-local.pp
sudo systemctl restart neodesk
```

Lies die Regeln in `neodesk-local.te`, bevor du das Modul lädst: Sie
erlauben genau das, was SELinux verweigert hat. So entfernst du das Modul
wieder:

```bash
sudo semodule -r neodesk-local
```
