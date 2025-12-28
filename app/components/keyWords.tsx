

export default function KeyWords() {

    const cardsList = [
        {
            phrase: "Fale ingles com",
            keyword: "Tia Glenda",
            backgroundImage: "url('https://picsum.photos/400/300?random=1')",
        },
        {
            phrase: "Melhore o seu",
            keyword: "ingreis",
            backgroundImage: "url('https://picsum.photos/400/300?random=2')",
        },
        {
            phrase: "Aumente suas perspectivas",
            keyword: "profissionais",
            backgroundImage: "url('https://picsum.photos/400/300?random=3')",
        }
    ];

    return (
        <section className="p-16 text-center">
            <h2 className="text-2xl font-bold">PROGRAMA INTENSIVO COM FOCO EM</h2>
            <p className="text-2xl font-bold text-blue-800">
                BUSINESS E CONVERSACAO
            </p>
            <p><span className="font-bold">Desenvolva rapidamente seu inglês</span> e melhore sua comunicação em calls, meetings, presentations, e-mails e muito mais!</p>
            <div className="flex items-center justify-center gap-4 mt-8 h-[50vh]">
                {
                    cardsList.map((card, index) => {
                        const sectionBackground = {
                            backgroundImage: card.backgroundImage,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat"
                        }
                        return (
                            <div style={sectionBackground} key={index} className="p-8 rounded-2xl bg-blue-50 flex flex-col justify-center items-center gap-4 w-1/4 h-full">
                                <h3 className="text-2xl font-bold text-center">{card.phrase}</h3>
                                <p className="text-2xl font-bold text-blue-800 uppercase">{card.keyword}</p>
                            </div>
                        )
                    })
                }
            </div>
        </section>
    );
}