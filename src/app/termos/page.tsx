import { FileText, Mail } from 'lucide-react';

export default function TermosPage() {
    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Header */}
            <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-12 md:py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <FileText className="w-16 h-16 text-white/80 mx-auto mb-4" />
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Termos de Uso
                    </h1>
                    <p className="text-white/80">
                        Última atualização: Dezembro de 2024
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-card p-8 md:p-12 prose prose-gray max-w-none">

                    <h2>1. Aceitação dos Termos</h2>
                    <p>
                        Ao acessar e usar o Eros Hub, você concorda com estes Termos de Uso.
                        Se você não concordar com qualquer parte destes termos, não use nossa plataforma.
                    </p>

                    <h2>2. Descrição do Serviço</h2>
                    <p>
                        O Eros Hub é uma plataforma de diretório que conecta usuários a profissionais
                        de acompanhamento. Não fornecemos nem intermediamos serviços de acompanhamento.
                        Somos apenas uma plataforma de divulgação.
                    </p>

                    <h2>3. Requisitos de Idade</h2>
                    <p>
                        Você deve ter pelo menos 18 anos de idade para utilizar o Eros Hub.
                        Ao usar nossa plataforma, você confirma que atende a este requisito.
                        Reservamo-nos o direito de verificar sua idade a qualquer momento.
                    </p>

                    <h2>4. Cadastro e Conta</h2>
                    <ul>
                        <li>Você é responsável por manter a confidencialidade de sua conta</li>
                        <li>Todas as atividades realizadas em sua conta são de sua responsabilidade</li>
                        <li>Você deve fornecer informações verdadeiras e atualizadas</li>
                        <li>Não é permitido criar contas falsas ou duplicadas</li>
                    </ul>

                    <h2>5. Para Profissionais Anunciantes</h2>
                    <p>
                        Ao anunciar no Eros Hub, você declara:
                    </p>
                    <ul>
                        <li>Ter mais de 18 anos</li>
                        <li>Ser responsável pelo conteúdo publicado em seu perfil</li>
                        <li>Que as fotos e informações são verdadeiras e de sua autoria</li>
                        <li>Que não está sob coação ou exploração de terceiros</li>
                        <li>Que possui todos os direitos sobre as mídias publicadas</li>
                    </ul>

                    <h2>6. Conteúdo Proibido</h2>
                    <p>É estritamente proibido publicar:</p>
                    <ul>
                        <li>Conteúdo envolvendo menores de idade</li>
                        <li>Conteúdo não consensual ou que sugira violência</li>
                        <li>Informações falsas de contato ou localização</li>
                        <li>Fotos de terceiros sem autorização</li>
                        <li>Qualquer conteúdo que viole leis brasileiras</li>
                    </ul>

                    <h2>7. Sistema de Avaliações</h2>
                    <p>
                        As avaliações devem ser honestas e baseadas em experiências reais.
                        Avaliações falsas, difamatórias ou que violem a privacidade de terceiros
                        serão removidas e podem resultar em banimento da plataforma.
                    </p>

                    <h2>8. Pagamentos e Reembolsos</h2>
                    <ul>
                        <li>Os planos são cobrados mensalmente, antecipadamente</li>
                        <li>Não há reembolso por períodos parciais de uso</li>
                        <li>Você pode cancelar seu plano a qualquer momento</li>
                        <li>Taxas de referência são cobradas sobre agendamentos realizados via plataforma</li>
                    </ul>

                    <h2>9. Limitação de Responsabilidade</h2>
                    <p>
                        O Eros Hub não se responsabiliza por:
                    </p>
                    <ul>
                        <li>Interações entre usuários fora da plataforma</li>
                        <li>Veracidade das informações fornecidas pelos anunciantes</li>
                        <li>Qualidade dos serviços prestados pelos profissionais</li>
                        <li>Danos diretos ou indiretos decorrentes do uso da plataforma</li>
                    </ul>

                    <h2>10. Suspensão e Encerramento</h2>
                    <p>
                        Reservamo-nos o direito de suspender ou encerrar contas que violem estes termos,
                        sem aviso prévio e sem direito a reembolso.
                    </p>

                    <h2>11. Alterações nos Termos</h2>
                    <p>
                        Podemos alterar estes termos a qualquer momento. Alterações significativas
                        serão comunicadas via email ou notificação na plataforma.
                    </p>

                    <h2>12. Contato</h2>
                    <p>
                        Para dúvidas sobre estes termos, entre em contato:
                    </p>
                    <p className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-[#E25352]" />
                        <a href="mailto:termos@eroshub.com.br" className="text-[#E25352] hover:underline">
                            termos@eroshub.com.br
                        </a>
                    </p>

                </div>
            </div>
        </div>
    );
}
