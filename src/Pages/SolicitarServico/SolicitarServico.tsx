import { FileText, Home, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SolicitarServico() {
  return (
    <main className="bg-white text-gray-800 mt-14 md:mt-20">
      {/* BARRA SUPERIOR */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-4 sm:px-6 md:px-10 text-white">
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
          Solicitar Serviço
        </h1>

        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <Link to="/" className="flex items-center gap-1 hover:underline">
            <Home size={16} />
            <span>Início</span>
          </Link>
          <MoveRight size={16} className="text-gray-300" />
          <span className="text-gray-200">Solicitar Serviço</span>
        </div>
      </section>

      {/* INTRODUÇÃO */}
      <section className="w-full bg-white py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-xl border border-gray-100 p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-center">
          <div className="w-16 h-16 bg-[#2B8CAE]/10 rounded-lg flex items-center justify-center">
            <FileText size={32} className="text-[#2B8CAE]" />
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
              Solicitação de Serviços da Sosoft
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Preencha o formulário abaixo para oficializar o seu pedido de
              serviço.
            </p>
          </div>
        </div>
      </section>

      {/* FORMULÁRIO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-gray-50/40 border border-gray-200 rounded-3xl p-6 sm:p-10">
          {/* TÍTULO */}
          <h2 className="text-xl md:text-2xl font-bold font-roboto-mono mb-6">
            Detalhes da Solicitação
          </h2>

          <div className="h-px bg-gray-300 w-full mb-10" />

          <form className="grid gap-6">
            {/* NOME E SOBRENOME */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-sm text-gray-500">
                  Primeiro nome
                </label>
                <input
                  type="text"
                  placeholder="Digite seu nome"
                  className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-gray-500">
                  Sobrenome
                </label>
                <input
                  type="text"
                  placeholder="Digite seu sobrenome"
                  className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]"
                />
              </div>
            </div>

            {/* TELEFONE E EMAIL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-sm text-gray-500">
                  Telefone
                </label>
                <input
                  type="tel"
                  placeholder="Digite seu terminal"
                  className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-gray-500">
                  E-mail
                </label>
                <input
                  type="email"
                  placeholder="Digite seu e-mail"
                  className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]"
                />
              </div>
            </div>

            {/* NOME DA EMPRESA */}
            <div>
              <label className="block mb-2 text-sm text-gray-500">
                Nome da Empresa (Opcional)
              </label>
              <input
                type="text"
                placeholder="Digite o nome da empresa"
                className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]"
              />
            </div>

            {/* PAÍS */}
            <div>
              <label className="block mb-2 text-sm text-gray-500">
                País ou Região
              </label>
              <select className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]">
                <option>Selecione o país</option>
              </select>
            </div>

            {/* MUNICÍPIO */}
            <div>
              <label className="block mb-2 text-sm text-gray-500">
                Município
              </label>
              <select className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]">
                <option>Selecione o município</option>
              </select>
            </div>

            {/* SERVIÇO */}
            <div>
              <label className="block mb-2 text-sm text-gray-500">
                Serviço a Solicitar
              </label>
              <select className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black focus:outline-none focus:border-[#2B8CAE]">
                <option>Selecione o serviço</option>
              </select>
            </div>

            {/* BOTÃO */}
            <div className="pt-6 flex justify-center">
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white rounded-xl font-semibold hover:opacity-90 transition-all duration-300"
              >
                Solicitar Pedido
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
