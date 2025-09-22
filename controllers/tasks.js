//リファクタリング用ファイル
//アルゴリズムはここに集約

const Task = require("../models/Task"); //TaskSchema利用のため

const getAllTasks = async (req, res) => {
  try {
    const allTasks = await Task.find({}); //ポストマンのボディにJsonを追加するため
    res.status(200).json(allTasks);
  } catch (err) {
    res.status(500).json(err);
  }
};
const createTasks = async (req, res) => {
  try {
    const createTasks = await Task.create(req.body); //ポストマンのボディにJsonを追加するため
    res.status(200).json(createTasks);
  } catch (err) {
    res.status(500).json(err);
  }
};
const getsingleTask = async (req, res) => {
  try {
    //postmanでgetをsendした際に、68cce367a87e33d35f07d1f9のようにランダムに振られたIdをDB側で確認して入力すると該当する1件が取得可能
    const getsingleTask = await Task.findOne({ _id: req.params.id }); //tasks.jsのところの_idはランダムで振られるもので、
    if (!getsingleTask) {
      return res.status(404).json(`_id:${req.params.id}は存在しません`);
    }
    res.status(200).json(getsingleTask);
  } catch (err) {
    res.status(500).json(err);
  }
};
const updateTasks = async (req, res) => {
  try {
    //postmanでgetをsendした際に、68cce367a87e33d35f07d1f9のようにランダムに振られたIdをDB側で確認して入力すると該当する1件が取得可能
    const updateTask = await Task.findOneAndUpdate(
      { _id: req.params.id },
      req.body,
      {
        new: true, //sendしたタイミングでデフォルトはもとの値を返して、再度取りに行くと更新が確認できるが、これをtrueで更新した値が返ってくる
      }
    );
    if (!updateTasks) {
      return res.status(404).json(`_id:${req.params.id}は存在しません`);
    }
    res.status(200).json(updateTasks);
  } catch (err) {
    res.status(500).json(err);
  }
};
const deleteTasks = async (req, res) => {
  try {
    //postmanでgetをsendした際に、68cce367a87e33d35f07d1f9のようにランダムに振られたIdをDB側で確認して入力すると該当する1件が取得可能
    const deleteTasks = await Task.findOneAndDelete({ _id: req.params.id });
    if (!deleteTasks) {
      return res.status(404).json(`_id:${req.params.id}は存在しません`);
    }
    res.status(200).json(deleteTasks);
  } catch (err) {
    res.status(500).json(err);
  }
};
module.exports = {
  getAllTasks,
  createTasks,
  getsingleTask,
  updateTasks,
  deleteTasks,
};
