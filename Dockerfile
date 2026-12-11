FROM nginx:alpine

# This script only adds `listen [::]:80;` to the stock default.conf, which we
# don't need (the cluster reaches pods over IPv4). On newer Alpine (3.24+) it
# runs `apk manifest`, which peaks at ~50Mi and hangs under our 25Mi / 25m
# CPU limits.
RUN rm /docker-entrypoint.d/10-listen-on-ipv6-by-default.sh

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html app.js podatki.js styles.css /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80
