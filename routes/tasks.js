//ルート設計用のファイル
const express = require("express");
const router = express.Router();//expressフレームワークのRouterを利用
const {
  getAllTasks,
  createTasks,
  getsingleTask,
  updateTasks,
  deleteTasks,
} = require("../controllers/tasks");

router.get("/", getAllTasks);

router.post("/", createTasks);

router.get("/:id", getsingleTask);

router.patch("/:id", updateTasks);

router.delete("/:id", deleteTasks);

module.exports = router;//app.jsで読み込めるようにエクスポート設定
