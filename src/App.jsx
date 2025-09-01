import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Brain, BookOpen, BarChart3, Calendar, Users, Star, Check, Play, Smartphone, Monitor, Mic } from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('chat')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold mb-6">
            Tony Stark tem o Jarvis.<br />
            <span className="text-blue-300">Você tem o Jarvis Educacional.</span>
          </h1>
          <p className="text-2xl mb-8 text-blue-200">
            <strong>Revolucione seus estudos apenas conversando.</strong>
          </p>
          
          {/* Interface Preview */}
          <div className="bg-gray-900 rounded-lg p-6 mb-8 max-w-4xl mx-auto">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-400 ml-4">🔒 jarvis.educacional.com</span>
            </div>
            <div className="text-left">
              <div className="bg-blue-600 p-3 rounded-lg mb-4">
                <div className="flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  <p className="text-sm font-semibold">Jarvis Doctor IA está analisando seu perfil de aprendizado...</p>
                </div>
              </div>
              
              {/* Dashboard Real */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="text-blue-300 font-semibold text-sm mb-2">📊 Progresso Geral</h4>
                  <div className="text-2xl font-bold text-white mb-1">84%</div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '84%'}}></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">52 hrs na semana passada</p>
                </div>
                
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="text-blue-300 font-semibold text-sm mb-2">🎯 Performance</h4>
                  <div className="text-2xl font-bold text-white mb-1">76%</div>
                  <div className="text-xs text-gray-400">Overall Score</div>
                  <div className="text-xs text-green-400 mt-1">↗ +12% esta semana</div>
                </div>
                
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="text-blue-300 font-semibold text-sm mb-2">📈 Próxima Meta</h4>
                  <div className="text-lg font-bold text-white">Simulado ENEM</div>
                  <div className="text-xs text-gray-400">Em 3 dias</div>
                  <div className="text-xs text-blue-400 mt-1">94% preparado</div>
                </div>
              </div>

              {/* Matérias Progress */}
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-blue-300 font-semibold text-sm mb-3">📚 Progresso por Matéria</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Matemática</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-700 rounded-full h-2 mr-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{width: '75%'}}></div>
                      </div>
                      <span className="text-xs text-gray-400">75%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Português</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-700 rounded-full h-2 mr-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{width: '82%'}}></div>
                      </div>
                      <span className="text-xs text-gray-400">82%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Ciências</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-700 rounded-full h-2 mr-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{width: '60%'}}></div>
                      </div>
                      <span className="text-xs text-gray-400">60%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">História</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-700 rounded-full h-2 mr-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{width: '70%'}}></div>
                      </div>
                      <span className="text-xs text-gray-400">70%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-full mb-4">
            Ativar Meu Jarvis Educacional Agora
          </Button>
          
          <div className="flex justify-center space-x-8 text-sm text-blue-200">
            <span>✅ 14 dias de garantia</span>
            <span>📱 Multidispositivo</span>
            <span>❌ Cancele quando quiser</span>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Explore a seção <strong>🤖 Jarvis Doctor IA</strong> em detalhes</h2>
          <p className="text-xl text-blue-200">ou escolha outra para descobrir suas funcionalidades</p>
        </div>

        {/* Jarvis Doctor IA Detailed Section */}
        <div className="bg-gray-900 rounded-2xl p-8 mb-12 max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <Brain className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">Jarvis Doctor IA em Ação</h3>
            <p className="text-blue-200">Primeira IA educacional proprietária do Brasil</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Chat Interface */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h4 className="text-xl font-bold mb-4 flex items-center">
                <Mic className="w-5 h-5 mr-2 text-blue-400" />
                Conversa Natural com IA
              </h4>
              <div className="space-y-3">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <p className="text-sm"><strong>Você:</strong> "Jarvis, estou com dificuldade em equações do 2º grau"</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg">
                  <p className="text-sm"><strong>Jarvis Doctor IA:</strong> "Identifiquei que você tem 68% de aproveitamento em álgebra. Vou criar um plano personalizado com 15 exercícios progressivos e 3 vídeos explicativos. Quer começar agora?"</p>
                </div>
                <div className="bg-blue-600 p-3 rounded-lg">
                  <p className="text-sm"><strong>Você:</strong> "Sim, e me lembre de revisar amanhã às 14h"</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg">
                  <p className="text-sm"><strong>Jarvis Doctor IA:</strong> "✅ Plano criado! ✅ Lembrete agendado para amanhã 14h. Seu cronograma foi otimizado automaticamente."</p>
                </div>
              </div>
            </div>

            {/* Analytics em Tempo Real */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h4 className="text-xl font-bold mb-4 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-blue-400" />
                Análise Inteligente
              </h4>
              <div className="space-y-4">
                <div className="bg-gray-700 p-3 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">Padrão de Aprendizado</span>
                    <span className="text-blue-400 text-sm">Identificado</span>
                  </div>
                  <p className="text-xs text-gray-400">Melhor performance: 14h-16h (87% acertos)</p>
                </div>
                
                <div className="bg-gray-700 p-3 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">Pontos Fracos</span>
                    <span className="text-red-400 text-sm">3 identificados</span>
                  </div>
                  <p className="text-xs text-gray-400">Geometria (45%), Funções (52%), Probabilidade (38%)</p>
                </div>
                
                <div className="bg-gray-700 p-3 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">Recomendação IA</span>
                    <span className="text-green-400 text-sm">Ativa</span>
                  </div>
                  <p className="text-xs text-gray-400">Focar 30min/dia em geometria por 2 semanas</p>
                </div>

                <div className="bg-blue-900 p-3 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">Previsão ENEM</span>
                    <span className="text-blue-300 text-sm">Atualizada</span>
                  </div>
                  <p className="text-xs text-blue-200">Matemática: 720 pontos (+45 em 30 dias)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Estatísticas do Jarvis Doctor */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">98.7%</div>
              <div className="text-xs text-gray-400">Precisão nas recomendações</div>
            </div>
            <div className="text-center bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-400">24/7</div>
              <div className="text-xs text-gray-400">Disponibilidade</div>
            </div>
            <div className="text-center bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-400">15.000+</div>
              <div className="text-xs text-gray-400">Padrões analisados</div>
            </div>
            <div className="text-center bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-400">&lt; 2s</div>
              <div className="text-xs text-gray-400">Tempo de resposta</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { id: 'chat', icon: '🤖', label: 'Jarvis Doctor IA' },
            { id: 'analytics', icon: '📊', label: 'Analytics Avançados' },
            { id: 'simulados', icon: '📝', label: 'Simulados Inteligentes' },
            { id: 'agenda', icon: '📅', label: 'Agenda Inteligente' },
            { id: 'progress', icon: '📈', label: 'Progresso' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg rounded-full mb-8">
          Quero Meu Jarvis Educacional Agora
        </Button>
      </div>

      {/* Simulados Section */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Sistema de Simulados Inteligentes</h2>
            <p className="text-xl text-blue-200">Preparação completa para ENEM e vestibulares</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Simulado Interface */}
            <div className="bg-gray-800 rounded-2xl p-8 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Simulado ENEM - Matemática</h3>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 px-3 py-1 rounded-full text-sm">Questão 4/10</div>
                  <div className="bg-red-600 px-3 py-1 rounded-full text-sm">⏱ 14:59</div>
                </div>
              </div>

              <div className="bg-gray-700 p-6 rounded-lg mb-6">
                <h4 className="text-lg font-semibold mb-4">
                  (ENEM 2023) Uma empresa de logística precisa calcular a rota mais eficiente 
                  para entregar produtos em 5 cidades. Considerando que a distância entre as 
                  cidades segue uma progressão aritmética, qual é a distância total percorrida?
                </h4>
                
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-gray-600 rounded-lg hover:bg-blue-600 cursor-pointer transition-colors">
                    <span className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center mr-3 text-sm font-bold">A</span>
                    <span>120 km</span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-600 rounded-lg hover:bg-blue-600 cursor-pointer transition-colors">
                    <span className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center mr-3 text-sm font-bold">B</span>
                    <span>150 km</span>
                  </div>
                  <div className="flex items-center p-3 bg-blue-600 rounded-lg">
                    <span className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center mr-3 text-sm font-bold">C</span>
                    <span>180 km ✓</span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-600 rounded-lg hover:bg-blue-600 cursor-pointer transition-colors">
                    <span className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center mr-3 text-sm font-bold">D</span>
                    <span>200 km</span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-600 rounded-lg hover:bg-blue-600 cursor-pointer transition-colors">
                    <span className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center mr-3 text-sm font-bold">E</span>
                    <span>240 km</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-900 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-400">7/10</div>
                  <div className="text-sm text-green-300">Acertos até agora</div>
                </div>
                <div className="bg-blue-900 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-400">2:15</div>
                  <div className="text-sm text-blue-300">Tempo médio/questão</div>
                </div>
                <div className="bg-purple-900 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-400">85%</div>
                  <div className="text-sm text-purple-300">Performance atual</div>
                </div>
              </div>
            </div>

            {/* Estatísticas dos Simulados */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg text-center">
                <BookOpen className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                <div className="text-2xl font-bold">12.847</div>
                <div className="text-sm text-gray-400">Questões disponíveis</div>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg text-center">
                <BarChart3 className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <div className="text-2xl font-bold">94.2%</div>
                <div className="text-sm text-gray-400">Precisão das questões</div>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg text-center">
                <Users className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                <div className="text-2xl font-bold">156</div>
                <div className="text-sm text-gray-400">Simulados realizados hoje</div>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg text-center">
                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <div className="text-2xl font-bold">+187</div>
                <div className="text-sm text-gray-400">Pontos ENEM médio</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">A Diferença é Real</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4 text-gray-400">Plataformas Comuns</h3>
              <div className="bg-gray-800 p-6 rounded-lg">
                <p className="text-gray-400">Apenas conteúdo estático e exercícios básicos</p>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Jarvis Educacional</h3>
              <div className="bg-blue-900 p-6 rounded-lg">
                <p className="text-white">IA que adapta, analisa e personaliza seu aprendizado</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-gray-800 p-8 rounded-lg max-w-2xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <Play className="w-16 h-16 text-blue-400" />
              </div>
              <p className="text-gray-400">Carregando demonstração...</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-full">
              Quero Meu Jarvis Educacional Agora
            </Button>
          </div>
        </div>
      </div>

      {/* Magic Demo Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ficou com preguiça de ver o vídeo?</h2>
          <p className="text-xl text-blue-200">Tudo bem, é essa mágica que o Jarvis Educacional faz. 👇</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-lg p-8 mb-8">
            <h3 className="text-xl font-bold mb-4">Você pergunta:</h3>
            <div className="bg-blue-900 p-6 rounded-lg mb-6">
              <p className="text-lg">
                "Oi Jarvis, preciso me preparar para o ENEM, tenho dificuldade em matemática, 
                quero estudar 2 horas por dia, tenho prova de química na sexta... 
                ah, e me lembre de revisar português amanhã às 14h"
              </p>
            </div>
            
            <h3 className="text-xl font-bold mb-4">Jarvis Doctor IA organiza automaticamente:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-blue-300 font-semibold mb-2">📚 Plano de Estudos</h4>
                <ul className="text-sm space-y-1">
                  <li>✅ Matemática: 45min/dia (foco em álgebra)</li>
                  <li>✅ Química: revisão intensiva até sexta</li>
                  <li>✅ Português: revisão agendada para amanhã 14h</li>
                </ul>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-blue-300 font-semibold mb-2">🎯 Simulados Personalizados</h4>
                <ul className="text-sm space-y-1">
                  <li>✅ Simulado ENEM adaptativo criado</li>
                  <li>✅ Questões de matemática priorizadas</li>
                  <li>✅ Cronômetro e análise de performance</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-full">
              Quero Organizar Meus Estudos Assim
            </Button>
          </div>
        </div>
      </div>

      {/* Multidispositivo Section */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Seu assistente educacional</h2>
            <h2 className="text-4xl font-bold mb-8">em qualquer lugar</h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Desktop para estudos intensivos, mobile para revisar no transporte. 
              Comandos por voz em ambos os dispositivos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
            <div className="text-center">
              <Monitor className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">🎤 Desktop, Mobile e Comandos por Voz</h3>
              <p className="text-gray-300">
                Não importa se você está em casa ou na escola — o Jarvis funciona como seu 
                assistente educacional pessoal em qualquer lugar.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="font-bold mb-2">Sincronização Automática</h4>
              <p className="text-sm text-gray-400">Progresso sempre atualizado em todos os dispositivos</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="font-bold mb-2">Dados Seguros</h4>
              <p className="text-sm text-gray-400">Criptografia de ponta a ponta em todos os dispositivos</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-gray-800 p-4 rounded-lg">
              <Smartphone className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-sm">"Adicionar tarefa: Revisar física"</p>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <Calendar className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-sm">"Me lembre do simulado às 15h"</p>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <BarChart3 className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-sm">"Como está meu progresso hoje?"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Como Funciona Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Como Funciona a Mágica</h2>
          <h3 className="text-3xl font-bold mb-8">Por que ter o Jarvis como seu assistente educacional?</h3>
          <blockquote className="text-xl text-blue-200 max-w-4xl mx-auto italic">
            "A diferença entre ter sucesso nos estudos e apenas sonhar com ele é a organização inteligente. 
            O Jarvis Educacional é seu primeiro passo para uma vida acadêmica extraordinária."
          </blockquote>
          <p className="text-sm text-gray-400 mt-4">— Tony Stark (provavelmente diria isso sobre educação)</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Etapa 1 */}
          <div className="text-center">
            <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-6 text-xl font-bold">
              1
            </div>
            <h3 className="text-2xl font-bold mb-4">Você Conversa Naturalmente</h3>
            <p className="text-gray-300 mb-6">
              Fale como fala com um amigo. Misture matérias, cronogramas, dificuldades e metas numa única mensagem.
            </p>
            <div className="bg-gray-900 p-4 rounded-lg">
              <p className="text-sm italic">
                "Oi Jarvis! Preciso terminar os exercícios de física até sexta, começar a revisar história, 
                estudar no máximo 3 horas por dia e não esquecer da prova de matemática quinta às 14h30..."
              </p>
            </div>
            <p className="text-blue-400 mt-4 font-semibold">Entrada Natural</p>
          </div>

          {/* Etapa 2 */}
          <div className="text-center">
            <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-6 text-xl font-bold">
              2
            </div>
            <h3 className="text-2xl font-bold mb-4">Jarvis Processa e Entende</h3>
            <p className="text-gray-300 mb-6">
              O Jarvis analisa, categoriza e organiza tudo automaticamente usando IA educacional avançada.
            </p>
            <div className="space-y-2">
              <div className="bg-gray-800 p-2 rounded text-sm">✅ Identifica matérias e prazos</div>
              <div className="bg-gray-800 p-2 rounded text-sm">✅ Reconhece dificuldades e metas</div>
              <div className="bg-gray-800 p-2 rounded text-sm">✅ Organiza cronograma de estudos</div>
              <div className="bg-gray-800 p-2 rounded text-sm">✅ Agenda provas e revisões</div>
            </div>
            <p className="text-blue-400 mt-4 font-semibold">IA Educacional Avançada</p>
          </div>

          {/* Etapa 3 */}
          <div className="text-center">
            <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-6 text-xl font-bold">
              3
            </div>
            <h3 className="text-2xl font-bold mb-4">Tudo Organizado Automaticamente</h3>
            <p className="text-gray-300 mb-6">
              Seus estudos organizados em segundos. Tudo categorizado, priorizado e pronto para ação.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-blue-900 p-2 rounded text-sm">📚 Cronograma</div>
              <div className="bg-blue-900 p-2 rounded text-sm">📝 Simulados</div>
              <div className="bg-blue-900 p-2 rounded text-sm">📊 Analytics</div>
              <div className="bg-blue-900 p-2 rounded text-sm">⏰ Lembretes</div>
              <div className="bg-blue-900 p-2 rounded text-sm">🎯 Metas</div>
              <div className="bg-blue-900 p-2 rounded text-sm">📈 Progresso</div>
            </div>
            <p className="text-blue-400 mt-4 font-semibold">Resultado Instantâneo</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-full">
            Quero Meu Jarvis Educacional Agora
          </Button>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Tecnologia Tony Stark,</h2>
            <h2 className="text-4xl font-bold mb-8">feita para estudantes brasileiros!</h2>
            <p className="text-xl text-blue-200">
              Por menos de R$ 0,33 por dia, tenha acesso ao seu próprio Jarvis Educacional. 
              Sem truques, sem pegadinhas, só resultados.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 p-8 rounded-2xl border-2 border-blue-600">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">🚀 Seu Jarvis Educacional Completo</h3>
                <p className="text-blue-200">seu assistente educacional completo</p>
              </div>
              
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-2">R$ 9,99</div>
                <div className="text-xl text-blue-200">/mês</div>
                <div className="text-sm text-blue-300 mt-2">Apenas R$ 0,33 por dia</div>
                <div className="text-sm text-blue-300">Menos que um chiclete 🍬</div>
              </div>

              <div className="space-y-3 mb-8">
                <h4 className="font-bold text-lg">✨ Tudo que você precisa incluído:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center"><Check className="w-4 h-4 text-green-400 mr-2" />Jarvis Doctor IA conversacional completo</div>
                  <div className="flex items-center"><Check className="w-4 h-4 text-green-400 mr-2" />Simulados e questões ilimitados</div>
                  <div className="flex items-center"><Check className="w-4 h-4 text-green-400 mr-2" />Analytics avançados de aprendizado</div>
                  <div className="flex items-center"><Check className="w-4 h-4 text-green-400 mr-2" />Agenda inteligente de estudos</div>
                  <div className="flex items-center"><Check className="w-4 h-4 text-green-400 mr-2" />Preparação completa para ENEM</div>
                  <div className="flex items-center"><Check className="w-4 h-4 text-green-400 mr-2" />Suporte educacional prioritário</div>
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg rounded-full mb-4">
                Começar Agora
              </Button>

              <div className="text-center text-sm text-blue-200">
                <div>🎯 14 dias de garantia</div>
                <div>Cancele quando quiser • Sem pegadinhas • Suporte em português</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Você Chegou Até Aqui Por Um Motivo</h2>
          <h3 className="text-3xl font-bold mb-8">Sabemos que você gostou do Jarvis Educacional,</h3>
          <h3 className="text-3xl font-bold mb-12">por isso rolou a página até aqui</h3>
          
          <p className="text-xl text-blue-200 mb-12">
            Você não chegou até aqui por acaso. Você reconhece uma oportunidade quando vê uma. 
            O Jarvis Educacional é sua chance de finalmente ter controle total dos seus estudos.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <Brain className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Seu Jarvis Educacional</h4>
              <p className="text-gray-300">
                O Jarvis Educacional é sua inteligência artificial educacional completa. 
                Como o Jarvis do Tony Stark, mas projetado especificamente para estudantes brasileiros.
              </p>
            </div>
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Transformação Total</h4>
              <p className="text-gray-300">
                Pare de alternar entre 8+ apps diferentes. O Jarvis centraliza tudo: 
                cronograma, simulados, analytics e lembretes em um só lugar.
              </p>
            </div>
            <div className="text-center">
              <Star className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Resultados Comprovados</h4>
              <div className="space-y-2">
                <div className="text-2xl font-bold">8.547+</div>
                <div className="text-sm text-gray-400">estudantes aprovados</div>
                <div className="text-2xl font-bold">4.8★</div>
                <div className="text-sm text-gray-400">avaliação média</div>
                <div className="text-2xl font-bold">94%</div>
                <div className="text-sm text-gray-400">recomendam</div>
                <div className="text-2xl font-bold">+187</div>
                <div className="text-sm text-gray-400">pontos ENEM médio</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Então, vamos ativar seu próprio Jarvis Educacional?</h3>
            <p className="text-lg text-blue-200 mb-8">
              Você já viu tudo que o Jarvis pode fazer. Agora é hora de parar de imaginar e 
              começar a viver uma vida acadêmica verdadeiramente organizada.
            </p>
          </div>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 text-xl rounded-full mb-4">
            Sim, Quero Meu Jarvis Educacional Agora!
          </Button>

          <div className="text-sm text-blue-200">
            <div>⚡ Ativação instantânea • 🎯 14 dias de garantia • 🔒 Sem compromisso</div>
            <div className="mt-2">(Sério, demora menos de 2 minutos para começar)</div>
          </div>

          <div className="flex justify-center space-x-8 mt-8 text-sm text-gray-400">
            <span>🔒 Dados 100% seguros</span>
            <span>📋 LGPD Compliance</span>
            <span>🇧🇷 Suporte em português</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

