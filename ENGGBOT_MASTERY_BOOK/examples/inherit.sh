unset LAB_COLOUR
LAB_COLOUR=light
bash -c 'printf "First: %s\n" "${LAB_COLOUR-unset}"'
export LAB_COLOUR
bash -c 'LAB_COLOUR=dark; printf "Child: %s\n" "$LAB_COLOUR"'
printf 'Parent: %s\n' "$LAB_COLOUR"
