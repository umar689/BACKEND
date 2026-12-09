const express = require("express");
const { default: mongoose } = require("mongoose");
const app = express();
const DBconnect=require("./config/DB")


DBconnect();

module.exports={app,mongoose}