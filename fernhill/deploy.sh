#!/usr/bin/env bash
# Upload fernhill/site to the web VM (/var/www/fernhill-it.de).
#   bash fernhill/deploy.sh
# The ssh host comes from DEPLOY_SSH_HOST or the untracked file .deploy-host
# in the repository root, as for deploy.sh there. The upload goes to a new
# folder that is swapped in; the previous version stays as fernhill-it.de.old.
set -euo pipefail
cd "$(dirname "$0")"
ssh_host="${DEPLOY_SSH_HOST:-$(cat ../.deploy-host 2>/dev/null || true)}"
[ -n "$ssh_host" ] || { echo 'Set DEPLOY_SSH_HOST or write the ssh host into .deploy-host' >&2; exit 2; }
host=fernhill-it.de
tar -C site -cf - . | ssh -o BatchMode=yes "$ssh_host" "
    set -e
    sudo rm -rf /var/www/$host.new
    sudo mkdir /var/www/$host.new
    sudo chown ubuntu:www-data /var/www/$host.new
    tar -C /var/www/$host.new -xf -
    chmod -R a+rX /var/www/$host.new
    sudo rm -rf /var/www/$host.old
    if [ -d /var/www/$host ]; then sudo mv /var/www/$host /var/www/$host.old; fi
    sudo mv /var/www/$host.new /var/www/$host
"
echo "Deployed to https://$host"
