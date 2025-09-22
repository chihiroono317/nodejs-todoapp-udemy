
const express = require("express");
const app = express();
const taskRoute = require("./routes/tasks"); //エクスポートされたrouterを利用出来るように設定
const connectDB = require("./db/connect");
require('dotenv').config();
app.use(express.json());//Json形式をもとにエクスプレスを利用できる
app.use(express.static("./public"))//htmlの読み込み

const PORT = 5000;

//ルーティング設定 1.routes/tasks.jsにルーティング部分切り出し
app.use("/api/v1/tasks", taskRoute); //""共通部分、異なる部分はtaskRouteに渡すイメージ

//ルーティング前
// app.get("/api/v1/tasks",(req,res) => {
//     res.send("タスクを取得しました")
// })

//DB接続
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URL)
    app.listen(PORT, () => console.log("サーバが起動しました"));
  } catch (err) {
    console.log(err);
  }
};
start();
