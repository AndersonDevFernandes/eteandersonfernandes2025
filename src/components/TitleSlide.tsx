import Image from 'next/image';
import { SlideData } from '@/data/slides';

interface TitleSlideProps {
  slide: SlideData;
}

const TitleSlide = ({ slide }: TitleSlideProps) => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-8" style={{ backgroundColor: '#D1D1D1' }}>
      {/* Cabeçalho com informações do curso */}
      <div className="w-full max-w-6xl mx-auto mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">
            <div>
              <p><strong className="text-blue-700">Curso:</strong> Desenvolvimento de Sistemas</p>
              <p><strong className="text-blue-700">Polo:</strong> ETE Epitácio Pessoa</p>
              <p><strong className="text-blue-700">Aluno:</strong> Anderson Fernandes da Silva</p>
            </div>
            <div>
              <p><strong className="text-blue-700">Cadeira:</strong> Engenharia de Software</p>
              <p><strong className="text-blue-700">Professor Formador:</strong> Tércio Cavalcanti</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto text-center">
        {/* Nome da Atividade */}
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
            Atividade: Aplicação do Framework Scrum
          </h2>
          <h3 className="text-lg md:text-xl text-gray-700">
            Desenvolvimento de Aplicativo de Gerenciamento de Tarefas Escolares
          </h3>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-blue-700 mb-6 leading-tight">
          Scrum na Prática
        </h1>
        <h2 className="text-2xl md:text-3xl font-medium text-gray-800 mb-8">
          Desenvolvendo um Aplicativo Escolar
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-4xl mx-auto">
          Gerenciamento Ágil de Tarefas com Foco no Cenário Educacional
        </p>
        
        <div className="max-w-3xl mx-auto mb-8">
          <Image 
            src={slide.image} 
            alt="Framework Scrum" 
            width={800}
            height={400}
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>

        {/* Descrição da Atividade */}
        <div className="bg-white rounded-lg p-6 border-l-4 border-blue-700 max-w-4xl mx-auto shadow-lg">
          <h3 className="text-xl font-semibold text-blue-800 mb-4">Cenário da Atividade</h3>
          <p className="text-gray-800 leading-relaxed text-left">
            <strong>Preparação:</strong> Para resolver o desafio você precisa usar os princípios ensinados na Unidade 02.
          </p>
          <p className="text-gray-800 leading-relaxed text-left mt-3">
            <strong>Cenário:</strong> Uma equipe de alunos foi convidada para desenvolver um aplicativo de 
            gerenciamento de tarefas escolares para uma escola local. Como o prazo é curto e as necessidades 
            podem mudar rapidamente, o grupo decidiu usar o Scrum para organizar o projeto.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TitleSlide;

