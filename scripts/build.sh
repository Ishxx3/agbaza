#!/bin/bash
set -e

KEY=$1
USER_SERVEUR=${USER_SERVEUR}
IP_SERVEUR=${IP_SERVEUR}

# Modifier ici le domaine / dossier distant
DOMAIN="agbaza.totonlionel.com"

echo "Build du projet React..."
npm install
npm run build

echo "Création du dossier distant /var/www/$DOMAIN (si pas existant)..."
ssh -i $KEY -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null ${USER_SERVEUR}@${IP_SERVEUR} "sudo mkdir -p /var/www/$DOMAIN"

echo "Configuration des permissions du dossier..."
ssh -i $KEY -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null ${USER_SERVEUR}@${IP_SERVEUR} "sudo chown -R ${USER_SERVEUR}:${USER_SERVEUR} /var/www/$DOMAIN"


echo "Upload du contenu buildé vers /var/www/$DOMAIN..."
rsync -avz --delete \
  -e "ssh -i $KEY -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null" \
  ./build/ \
  ${USER_SERVEUR}@${IP_SERVEUR}:/var/www/$DOMAIN/
