# 1. 使用自定义镜像 ( 基于轻量级的 Nginx Alpine 版本)作为基础镜像
#FROM nginx:1.29.4-trixie
FROM  advisor-nginx-spa-base:1.0

# 2. 删除 Nginx 默认的静态文件
RUN rm -rf /usr/share/nginx/html/*

# 3. 将本地的 dist 目录内容拷贝到容器内的 Web 目录
COPY ./dist-doc /usr/share/nginx/html

RUN chmod -R 755 /usr/share/nginx/html && \
    chown -R nginx:nginx /usr/share/nginx/html
    
# 4. (可选) 如果你有自定义的 nginx.conf，拷贝进去
# COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# 5. 暴露 80 端口
EXPOSE 80

# 6. 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]

# 7. Health Check 
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD   curl -f -s http://localhost/ || exit 1
