const express = require('express');
const apiRoutes = require('./routes');
const {ServerConfig, Logger} = require('./config/index');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger-config');

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api',apiRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.listen(ServerConfig.PORT || 3000,(req,res)=>{
    console.log("server running on port");
    Logger.info("Success started",{});
})