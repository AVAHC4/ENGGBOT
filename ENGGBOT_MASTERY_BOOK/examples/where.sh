cd examples/shell-lab || exit 1
printf 'Start\n'
pwd
ls -1
cat notes.txt
(
  cd .. && pwd
)
printf 'After\n'
pwd
