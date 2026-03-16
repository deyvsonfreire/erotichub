import { Shield, Mail } from 'lucide-react';

export default function PrivacidadePage() {
    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Header */}
            <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-12 md:py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <Shield className="w-16 h-16 text-white/80 mx-auto mb-4" />
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Política de Privacidade
                    </h1>
                    <p className="text-white/80">
                        Última atualização: Dezembro de 2024
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-card p-8 md:p-12 prose prose-gray max-w-none">

                    <h2>1. Introdução</h2>
                    <p>
                        O Eros Hub valoriza sua privacidade. Esta política descreve como coletamos,
                        usamos e protegemos suas informações pessoais ao usar nossa plataforma.
                    </p>

                    <h2>2. Informações que Coletamos</h2>

                    <h3>2.1 Informações fornecidas por você</h3>
                    <ul>
                        <li>Nome, email e telefone ao criar conta</li>
                        <li>Fotos e descrições em perfis de anunciantes</li>
                        <li>Avaliações e comentários publicados</li>
                        <li>Mensagens enviadas através da plataforma</li>
                        <li>Informações de pagamento para planos premium</li>
                    </ul>

                    <h3>2.2 Informações coletadas automaticamente</h3>
                    <ul>
                        <li>Endereço IP e localização aproximada</li>
                        <li>Tipo de dispositivo e navegador</li>
                        <li>Páginas visitadas e tempo de permanência</li>
                        <li>Dados de cookies e tecnologias similares</li>
                    </ul>

                    <h2>3. Como Usamos Suas Informações</h2>
                    <ul>
                        <li>Fornecer e melhorar nossos serviços</li>
                        <li>Processar pagamentos e gerenciar assinaturas</li>
                        <li>Enviar notificações importantes sobre sua conta</li>
                        <li>Personalizar sua experiência na plataforma</li>
                        <li>Prevenir fraudes e garantir segurança</li>
                        <li>Cumprir obrigações legais</li>
                    </ul>

                    <h2>4. Compartilhamento de Informações</h2>
                    <p>
                        Não vendemos suas informações pessoais. Podemos compartilhar dados com:
                    </p>
                    <ul>
                        <li><strong>Processadores de pagamento:</strong> Para processar transações</li>
                        <li><strong>Provedores de serviço:</strong> Que nos ajudam a operar a plataforma</li>
                        <li><strong>Autoridades:</strong> Quando exigido por lei ou ordem judicial</li>
                    </ul>

                    <h2>5. Segurança dos Dados</h2>
                    <p>
                        Utilizamos medidas de segurança padrão da indústria, incluindo:
                    </p>
                    <ul>
                        <li>Criptografia SSL/TLS em todas as comunicações</li>
                        <li>Armazenamento seguro de senhas com hash</li>
                        <li>Acesso restrito a dados pessoais</li>
                        <li>Monitoramento contínuo de segurança</li>
                    </ul>

                    <h2>6. Seus Direitos (LGPD)</h2>
                    <p>
                        De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
                    </p>
                    <ul>
                        <li><strong>Acesso:</strong> Solicitar cópia dos seus dados</li>
                        <li><strong>Correção:</strong> Corrigir dados incorretos</li>
                        <li><strong>Exclusão:</strong> Solicitar remoção dos seus dados</li>
                        <li><strong>Portabilidade:</strong> Transferir seus dados para outro serviço</li>
                        <li><strong>Revogação:</strong> Retirar consentimento a qualquer momento</li>
                    </ul>

                    <h2>7. Cookies</h2>
                    <p>
                        Usamos cookies para:
                    </p>
                    <ul>
                        <li>Manter você conectado</li>
                        <li>Lembrar preferências</li>
                        <li>Analisar uso da plataforma</li>
                        <li>Personalizar conteúdo</li>
                    </ul>
                    <p>
                        Você pode desativar cookies nas configurações do seu navegador,
                        mas isso pode afetar algumas funcionalidades.
                    </p>

                    <h2>8. Retenção de Dados</h2>
                    <p>
                        Mantemos seus dados enquanto sua conta estiver ativa. Após exclusão da conta,
                        os dados são removidos em até 30 dias, exceto quando a retenção for necessária
                        por obrigação legal.
                    </p>

                    <h2>9. Menores de Idade</h2>
                    <p>
                        Nossa plataforma é destinada exclusivamente a maiores de 18 anos.
                        Não coletamos intencionalmente dados de menores de idade.
                    </p>

                    <h2>10. Alterações nesta Política</h2>
                    <p>
                        Podemos atualizar esta política periodicamente. Alterações significativas
                        serão comunicadas via email ou notificação na plataforma.
                    </p>

                    <h2>11. Contato</h2>
                    <p>
                        Para exercer seus direitos ou tirar dúvidas sobre privacidade:
                    </p>
                    <p className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-[#E25352]" />
                        <a href="mailto:privacidade@eroshub.com.br" className="text-[#E25352] hover:underline">
                            privacidade@eroshub.com.br
                        </a>
                    </p>

                </div>
            </div>
        </div>
    );
}
