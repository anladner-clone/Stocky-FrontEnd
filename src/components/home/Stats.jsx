const Stats = () => {

    const STATS = [
        {
            title: "Almacenes Globales",
            value: "2,500+"
        },
        {
            title: "Inventario Rastreado",
            value: "$4.2B"
        },
        {
            title: "Envíos Diarios",
            value: "150k"
        },
        {
            title: "Garantía de Uptime",
            value: "99.9%"
        }
    ]

    return (
        <section className="bg-primary-container py-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-y-10">
                {
                    STATS.map((stat, index) => (
                        <div className="text-center" key={index}>
                            <div className="text-white font-headline-md">{stat.value}</div>
                            <div className="text-on-primary-container font-label-md uppercase">{stat.title}</div>
                        </div>
                    ))
                }
            </div>
        </section>
    )
}

export default Stats