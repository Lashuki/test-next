
import styles from "./Button.module.scss"


type Props = {
    title: string;
    className?: string;
    disabled?: boolean;
    mode?: "fill" | "outline";
}


export default (prop: Props) => {

    const classes = [styles.container, prop.className];

    if (prop.mode == "outline") classes.push(styles.outline)
    else classes.push(styles.fill)

    return (
        <button   disabled={prop.disabled} className={classes.join(' ').trim()}>
            {prop.title}
        </button>
    )
}