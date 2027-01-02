function announce(text) {
  console.log(text);
}
function prepare() {
  announce("start");
  setTimeout(() => announce("timer"), 0);
  queueMicrotask(() => announce("microtask"));
  announce("end");
}
prepare();
announce("after");
