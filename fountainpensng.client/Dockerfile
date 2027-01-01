# ----------------------------
# build from source
# ----------------------------
    FROM node:24 AS build

    WORKDIR /app
    
    COPY package*.json .
    RUN npm install
    
    COPY . .
    RUN npm run build
    
    # ----------------------------
    # run with nginx
    # ----------------------------
    FROM nginx/nginx-unprivileged:alpine
    
    COPY nginx.conf /etc/nginx/conf.d/default.conf
    COPY --from=build /app/dist/fountainpensng.client/browser /usr/share/nginx/html
    
    EXPOSE 8080
