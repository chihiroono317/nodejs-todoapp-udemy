const params = window.location.search;
const id = new URLSearchParams(params).get("id"); //searchの中身をちゅとくすると、URLの?=の部分が残ってしまうので、id部分のみを取得
const taskIDDOM = document.querySelector(".task-edit-id");
const taskNameDOM = document.querySelector(".task-edit-name");
const editFormDOM = document.querySelector(".single-task-form");
const formAlertDOM = document.querySelector(".form-alert");
const taskCompletedDOM = document.querySelector(".task-edit-completed");

//１つの特定のタスクを取得する
const showTask = async () => {
  try {
    const { data: task } = await axios.get(`/api/v1/tasks/${id}`);
    //タスクの中身を分割代入
    const { _id, completed, name } = task;
    taskIDDOM.textContent = _id;
    taskNameDOM.value = name;
    if(completed){
        taskCompletedDOM.checked = true
    }
  } catch (error) {
    console.log(error);
  }
};
showTask();

//タスクの編集
editFormDOM.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const taskName = taskNameDOM.value;
    const taskCompleted = taskCompletedDOM.checked
    const { data: task } = await axios.patch(`/api/v1/tasks/${id}`, {
      name: taskName,
      completed:taskCompleted,
    });
    formAlertDOM.style.display = "block";
    formAlertDOM.textContent = "編集に成功しました";
    formAlertDOM.classList.add("text-success");
    setTimeout(() => {
      formAlertDOM.style.display = "none";
      formAlertDOM.classList.remove("text-success");
    }, 3000);
  } catch (error) {
    console.log(error);
  }
});
