FROM node
WORKDIR /learning
COPY . .
RUN npm install
CMD ["npm","start"]