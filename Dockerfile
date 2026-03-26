# 使用極致輕量化的 Nginx 鏡像作為基礎
FROM nginx:alpine

# 設定工作目錄到 Nginx 預設存放網頁檔案的路徑
WORKDIR /usr/share/nginx/html

# 將當前資料夾下的所有檔案（index.html, main.js）複製到鏡像中
COPY . .

# Nginx 預設就會監聽 80 連接埠，所以不需要特別寫 EXPOSE，
# 但為了清晰，通常會標註一下
EXPOSE 80