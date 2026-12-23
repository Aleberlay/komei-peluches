import './badge.css';

export default function Badge({ units }) {
    console.log("Soy un Badge!", units)

    let badgeClass = "badge badge--in-stock"
    if (units === 0)
        badgeClass = "badge badge--no-stock"

    return (<div className={badgeClass}>
        {units} unidades
    </div>)
}