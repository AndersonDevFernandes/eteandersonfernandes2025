import Image from 'next/image';
import { CheckCircle, Users, Calendar, ClipboardList, Search, TrendingUp, List, Box, Clock, Target, Code, Handshake } from 'lucide-react';
import { SlideData } from '@/data/slides';

interface ContentSlideProps {
  slide: SlideData;
}

const ContentSlide = ({ slide }: ContentSlideProps) => {
  const getIcon = (iconName: string) => {
    const icons = {
      'check': CheckCircle,
      'users': Users,
      'calendar': Calendar,
      'tasks': ClipboardList,
      'search': Search,
      'trending': TrendingUp,
      'list': List,
      'cubes': Box,
      'clock': Clock,
      'target': Target,
      'code': Code,
      'handshake': Handshake
    };
    const IconComponent = icons[iconName as keyof typeof icons] || CheckCircle;
    return <IconComponent className="h-5 w-5" />;
  };

  const renderContent = () => {
    // Slide de papéis do Scrum
    if (slide.content) {
      return (
        <div className="space-y-6">
          {slide.content.map((role, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-300">
              <h3 className="text-2xl font-semibold text-blue-700 mb-3">{role.title}</h3>
              <p className="text-lg text-gray-800 leading-relaxed">{role.description}</p>
            </div>
          ))}
        </div>
      );
    }

    // Slide de cerimônias - visão geral
    if (slide.ceremonies) {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-800 leading-relaxed mb-8">{slide.intro}</p>
          <div className="grid gap-4">
            {slide.ceremonies.map((ceremony, index) => (
              <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-300">
                <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {index + 1}
                </div>
                <span className="text-lg font-medium text-gray-800">{ceremony}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Slide de Sprint
    if (slide.features && Array.isArray(slide.features) && typeof slide.features[0] === 'string') {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-800 leading-relaxed">{slide.description}</p>
          <p className="text-lg text-gray-800 leading-relaxed">{slide.additionalText}</p>
          <div className="grid gap-4 mt-8">
            {(slide.features as string[]).map((feature, index) => (
              <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-300">
                <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center text-white mr-4">
                  {getIcon('clock')}
                </div>
                <span className="text-lg text-gray-800">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Slide de Planning
    if (slide.steps) {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="space-y-4">
            {slide.steps.map((step, index) => (
              <div key={index} className="flex items-start bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4 mt-1 flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Slide de Daily
    if (slide.questions && Array.isArray(slide.questions) && typeof slide.questions[0] === 'string') {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="bg-gray-50 border-l-4 border-yellow-500 p-6 rounded-lg">
            <div className="space-y-4">
              {(slide.questions as string[]).map((question, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4 mt-1 flex-shrink-0">
                    {getIcon('check')}
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">{question}</p>
                </div>
              ))}
            </div>
          </div>
          {slide.benefits && (
            <div className="mt-8 space-y-3">
              {slide.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-5 h-5 text-yellow-500 mr-3">
                    {getIcon('check')}
                  </div>
                  <span className="text-lg text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    // Slide de Review
    if (slide.process) {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="space-y-6">
            {slide.process.map((item, index) => (
              <div key={index} className="flex items-start bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  {getIcon(index === 0 ? 'code' : index === 1 ? 'users' : 'trending')}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">{item.title}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Slide de Retrospective
    if (slide.questions && Array.isArray(slide.questions) && typeof slide.questions[0] === 'object') {
      const questions = slide.questions as Array<{type: string; title: string; description: string}>;
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="grid gap-6">
            {questions.map((question, index) => (
              <div 
                key={index} 
                className={`p-6 rounded-lg border-l-4 ${
                  question.type === 'positive' ? 'bg-green-50 border-green-500' :
                  question.type === 'negative' ? 'bg-red-50 border-red-500' :
                  'bg-yellow-50 border-yellow-500'
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{question.title}</h3>
                <p className="text-gray-700">{question.description}</p>
              </div>
            ))}
          </div>
          {slide.benefits && (
            <div className="mt-8 space-y-3">
              {slide.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-5 h-5 text-blue-600 mr-3">
                    {getIcon('check')}
                  </div>
                  <span className="text-lg text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    // Slide de Artefatos
    if (slide.artifacts) {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="space-y-6">
            {slide.artifacts.map((artifact, index) => (
              <div key={index} className="flex items-center bg-white p-6 rounded-lg shadow-sm border border-gray-100 border-l-4 border-l-blue-600">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  {getIcon(artifact.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">{artifact.name}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{artifact.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Product Backlog
    if (slide.example && Array.isArray(slide.example)) {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="space-y-6">
            {slide.features && Array.isArray(slide.features) && typeof slide.features[0] === 'object' && slide.features.map((feature, index) => (
              <div key={index} className="flex items-start bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="w-6 h-6 text-blue-600 mr-4 mt-1">
                  {getIcon(index === 0 ? 'trending' : 'trending')}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">{(feature as {title: string; description: string}).title}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{(feature as {title: string; description: string}).description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Exemplo para o Aplicativo Escolar:</h3>
            <div className="space-y-3">
              {(slide.example as string[]).map((item, index) => (
                <div key={index} className="flex items-center bg-white p-4 rounded border-l-3 border-l-yellow-500">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Sprint Backlog
    if (slide.board) {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="space-y-6">
            {slide.features && Array.isArray(slide.features) && typeof slide.features[0] === 'object' && slide.features.map((feature, index) => (
              <div key={index} className="flex items-start bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="w-6 h-6 text-blue-600 mr-4 mt-1">
                  {getIcon(index === 0 ? 'handshake' : 'tasks')}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">{(feature as {title: string; description: string}).title}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{(feature as {title: string; description: string}).description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-lg p-6 mt-8">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded border">
                <h4 className="font-semibold text-center text-gray-800 mb-3 pb-2 border-b">A Fazer</h4>
                {slide.board.todo.map((task, index) => (
                  <div key={index} className="bg-blue-50 border-l-3 border-l-blue-600 p-2 mb-2 rounded text-sm">
                    {task}
                  </div>
                ))}
              </div>
              <div className="bg-white p-4 rounded border">
                <h4 className="font-semibold text-center text-gray-800 mb-3 pb-2 border-b">Em Progresso</h4>
                {slide.board.inProgress.map((task, index) => (
                  <div key={index} className="bg-blue-50 border-l-3 border-l-blue-600 p-2 mb-2 rounded text-sm">
                    {task}
                  </div>
                ))}
              </div>
              <div className="bg-white p-4 rounded border">
                <h4 className="font-semibold text-center text-gray-800 mb-3 pb-2 border-b">Concluído</h4>
                {slide.board.done.map((task, index) => (
                  <div key={index} className="bg-blue-50 border-l-3 border-l-blue-600 p-2 mb-2 rounded text-sm">
                    {task}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Incremento
    if (slide.characteristics) {
      return (
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{slide.description}</p>
          <div className="space-y-6">
            {slide.characteristics.map((characteristic, index) => (
              <div key={index} className="flex items-center bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  {getIcon(index === 0 ? 'check' : index === 1 ? 'search' : 'code')}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">{characteristic.title}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{characteristic.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-blue-50 border-l-4 border-yellow-500 p-6 rounded-lg mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Exemplo para o Aplicativo Escolar:</h3>
            <p className="text-gray-700 leading-relaxed">{slide.example as string}</p>
          </div>
        </div>
      );
    }

    // Fallback para descrição simples
    return (
      <div className="space-y-6">
        <p className="text-lg text-gray-700 leading-relaxed">{slide.description}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#D1D1D1' }}>
      <div className="max-w-7xl mx-auto p-8">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 text-center mb-12">
          {slide.title}
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="order-2 lg:order-1">
            {renderContent()}
          </div>
          
          <div className="order-1 lg:order-2 flex justify-center">
            <Image 
              src={slide.image} 
              alt={slide.title} 
              width={500}
              height={400}
              className="max-w-full h-auto rounded-lg shadow-lg"
              style={{ maxHeight: '500px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSlide;

