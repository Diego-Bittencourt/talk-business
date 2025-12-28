"use client";
export default function SubscribeForm() {

    const inputClasses = "p-3 border-b-2 border-gray-400 focus:outline-none focus:border-blue-800 w-full";
    const sectionBackground = {
        backgroundImage: "url('https://picsum.photos/400/300/?blur')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
    };

    const submitHandler = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData);
        console.log(data);
    }

    return(
        <section style={ sectionBackground } className="flex md:flex-row flex-col items-center justify-center gap-4 w-full text-gray-950 sm:p-16 p-8">
            <div className="space-y-8">
                <h1 className="text-4xl font-bold">Ingles com a Tia Glenda, focando nos business.</h1>
                <div >
                    <p className="text-2xl text-blue-900">Aumente suas perspectivas profissionais</p>
                    <p className="text-xl">Com a Tia Glenda, você pode se preparar para o mercado de trabalho com facilidade e eficiência.</p>
                </div>
            </div>
            <div className="rounded-2xl bg-blue-50 p-8 space-y-6 max-w-lg md:w-3/4 w-full">
                <h2 className="sm:text-2xl text-lg text-center"><span className="font-bold text-red-950">Preencha</span> e receba as informações completas dos nossos planos:</h2>
                <form id="contato" className="flex flex-col items-center justify-center gap-4 space-y-7" onSubmit={ e => submitHandler(e)} >
                    <input name="name" className={inputClasses} type="text" placeholder="Nome" />
                    <input name="email" className={inputClasses} type="email" placeholder="Email" />
                    <button className="border-2 border-red-800 rounded-lg text-md sm:text-2xl font-bold p-2" type="submit">QUERO SABER MAIS</button>
                </form>
            </div>
        </section>
    );

};