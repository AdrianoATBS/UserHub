import { HttpResponse, http } from "msw";
export const userHandlers = [
    http.get('/users', () => {
        return HttpResponse.json([
                { id: 1, nome: 'John Doe', username: 'johndoe', email: 'john.doe@example.com', 
                cargo: 'Desenvolvedor', especialidade: 'Frontend', projetos: 5, 
                img: '/img/John.Doe.jpg' },
                
                { id: 2, nome: 'Jane Smith', username: 'janesmith', email: 'jane.smith@example.com', 
                cargo: 'Designer', especialidade: 'UI/UX', projetos: 3, 
                img: '/img/Jane.Smith.jpg' },
            
                { id: 3, nome: 'Michael Johnson', username: 'michaeljohnson', email: 'michael.johnson@example.com', 
                cargo: 'Gerente de Projetos', especialidade: 'Gestão de Projetos', projetos: 7, 
                img: '/img/Michael.Johnson.jpg' },
            
                { id: 4, nome: 'Emily Davis', username: 'emilydavis', email: 'emily.davis@example.com', 
                cargo: 'Analista de Dados', especialidade: 'Análise de Dados', projetos: 2, 
                img: '/img/Emily.Davis.jpg' },
            
                {id: 5, nome: 'Roberta Silva', username: 'robertasilva', email: 'roberta.silva@example.com', 
                cargo: 'Coordenadora de Marketing', especialidade: 'Marketing Digital', projetos: 4, 
                img: '/img/Roberta.Silva.jpg' },
            
                {id: 6, nome: 'Carlos Oliveira', username: 'carlosoliveira', email: 'carlos.oliveira@example.com', 
                cargo: 'Analista de Marketing', especialidade: 'Marketing Digital', projetos: 6, 
                img: '/img/Carlos.Oliveira.jpg' },
                { 
                id: 7, nome: 'Lucas Ferreira', username: 'lucasferreira', 
                email: 'lucas.ferreira@example.com', cargo: 'Desenvolvedor Backend', 
                especialidade: 'Node.js', projetos: 8, img: '/img/Lucas.Ferreira.jpg' 
                },

            { 
                id: 8, nome: 'Mariana Costa', username: 'marianacosta', 
                email: 'mariana.costa@example.com', cargo: 'Desenvolvedora Frontend', 
                especialidade: 'React', projetos: 4, img: '/img/Mariana.Costa.jpg' 
            },

            { 
                id: 9, nome: 'Pedro Santos', username: 'pedrosantos', 
                email: 'pedro.santos@example.com', cargo: 'Engenheiro de Software', 
                especialidade: 'C# e .NET', projetos: 9, img: '/img/Pedro.Santos.jpg' 
            },

            { 
                id: 10, nome: 'Ana Martins', username: 'anamartins', 
                email: 'ana.martins@example.com', cargo: 'Product Owner', 
                especialidade: 'Gestão de Produtos', projetos: 5, img: '/img/Ana.Martins.jpg' 
            },

            { 
                id: 11, nome: 'Gabriel Almeida', username: 'gabrielalmeida', 
                email: 'gabriel.almeida@example.com', cargo: 'Desenvolvedor Full Stack', 
                especialidade: 'React e Node.js', projetos: 6, img: '/img/Gabriel.Almeida.jpg' 
            },

            { 
                id: 12, nome: 'Beatriz Rodrigues', username: 'beatrizrodrigues', 
                email: 'beatriz.rodrigues@example.com', cargo: 'UX Designer', 
                especialidade: 'Experiência do Usuário', projetos: 3, img: '/img/Beatriz.Rodrigues.jpg' 
            },

            { 
                id: 13, nome: 'Rafael Gomes', username: 'rafaelgomes', 
                email: 'rafael.gomes@example.com', cargo: 'Analista de Sistemas', 
                especialidade: 'Arquitetura de Software', projetos: 7, img: '/img/Rafael.Gomes.jpg' 
            },

            { 
                id: 14, nome: 'Camila Pereira', username: 'camilapereira', 
                email: 'camila.pereira@example.com', cargo: 'Analista de RH', 
                especialidade: 'Gestão de Pessoas', projetos: 2, img: '/img/Camila.Pereira.jpg' 
            },

            { 
                id: 15, nome: 'Felipe Carvalho', username: 'felipecarvalho', 
                email: 'felipe.carvalho@example.com', cargo: 'Desenvolvedor Mobile', 
                especialidade: 'React Native', projetos: 5, img: '/img/Felipe.Carvalho.jpg' 
            },

            { 
                id: 16, nome: 'Juliana Ribeiro', username: 'julianaribeiro', 
                email: 'juliana.ribeiro@example.com', cargo: 'Analista de QA', 
                especialidade: 'Testes Automatizados', projetos: 8, img: '/img/Juliana.Ribeiro.jpg' 
            },

            { 
                id: 17, nome: 'Bruno Lima', username: 'brunolima', 
                email: 'bruno.lima@example.com', cargo: 'DevOps Engineer', 
                especialidade: 'Docker e CI/CD', projetos: 6, img: '/img/Bruno.Lima.jpg' 
            },

            { 
                id: 18, nome: 'Larissa Mendes', username: 'larissamendes', 
                email: 'larissa.mendes@example.com', cargo: 'Cientista de Dados', 
                especialidade: 'Python e Machine Learning', projetos: 4, img: '/img/Larissa.Mendes.jpg' 
            },

            { 
                id: 19, nome: 'Thiago Nascimento', username: 'thiagonascimento', 
                email: 'thiago.nascimento@example.com', cargo: 'Desenvolvedor Backend', 
                especialidade: 'Java e Spring Boot', projetos: 10, img: '/img/Thiago.Nascimento.jpg' 
            },

            { 
                id: 20, nome: 'Isabela Rocha', username: 'isabelarocha', 
                email: 'isabela.rocha@example.com', cargo: 'Gerente de Produto', 
                especialidade: 'Metodologias Ágeis', projetos: 3, img: '/img/Isabela.Rocha.jpg' 
            },
            {
                id: 21, nome: 'Vinicius Almeida', username: 'vinicius almeida', 
                email: 'vinicius.almeida@example.com', cargo: 'Desenvolvedor Full Stack', 
                especialidade: 'JavaScript, React e Node.js', projetos: 7, img: '/img/Vinicius.Almeida.jpg' 
            }
        ])
    })
]