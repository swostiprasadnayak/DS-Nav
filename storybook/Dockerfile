# The built Storybook, served by nginx as a non-root user on 8080 (the application chart's default port).
# Build the static site first (npm run storybook:build); the image only copies it:
#   docker build -f storybook/Dockerfile storybook
FROM nginxinc/nginx-unprivileged:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY storybook-static /usr/share/nginx/html

EXPOSE 8080
