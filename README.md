# 🎯 Rolê Certo

Aplicativo móvel brasileiro de descoberta de eventos e cultura local que aproxima turistas, moradores e artistas. O nome une "Rolê" (sair, se descontrair) a "Certo" (local exato do evento, próximo ao usuário).

> **Status do projeto:** MVP em desenvolvimento (prazo de 11 dias). O foco desta entrega é validar o fluxo principal: cadastro de usuário e artista, feed de eventos, detalhes e publicação. Funcionalidades como mapa interativo, notificações push e cache offline estão planejadas para versões futuras.

## 📌 Sobre o Projeto

O Rolê Certo reúne em um só lugar desde um show em barzinho com sertanejo até um festival gospel, feira de artesanato, exposição, palestra, evento de carros ou festival gastronômico — evitando que o usuário precise instalar vários aplicativos.

O público-alvo são turistas de outros estados e moradores dos arredores dos eventos, com foco em bem-estar social e escolha personalizada de entretenimento próximo.

### 🎯 Diferencial

- **Guia vivo de eventos e cultura local**, não apenas um app de ingressos.
- **Artistas podem se autoclassificar** (gospel, sertanejo, rock, etc.) e publicar sua agenda, dando visibilidade a quem não aparece em grandes plataformas como o Sympla.
- **Dois perfis distintos**: usuário comum (turista/morador) e artista.

## 🗂️ Escopo de Conteúdo

O app cobre cinco categorias principais:

| Categoria | Exemplos |
|---|---|
| 🎵 Músicas e shows | Barzinho com sertanejo, festival gospel, show de rock independente |
| 🎉 Festas | Bloco de carnaval, festa junina, balada, festa religiosa |
| 🎨 Cultura | Exposições, teatro, cinema ao ar livre, sarau, palestra |
| 🛍️ Feiras e artesanato | Feira de rua, feira orgânica, feira de artesanato, brechó |
| ⭐ Eventos especiais | Evento de carros, encontro de colecionadores, festival gastronômico |

## ⚙️ Funcionalidades do MVP

- Cadastro e login de usuários comuns e artistas.
- Escolha de cidade e estado no cadastro.
- Feed de eventos com dados vindos do Supabase.
- Tela de detalhes do evento.
- Publicação de eventos por artistas (título, categoria, data, local, preço).
- Perfil adaptado ao tipo de usuário (comum ou artista).
- Navegação protegida por autenticação (rotas `(auth)` e `(tabs)`).

### 🚧 Trabalho Futuro (pós-MVP)

- Mapa interativo com eventos próximos (`react-native-maps`).
- Notificações push de eventos e cancelamentos (`expo-notifications`).
- Cache offline para consulta sem rede (`expo-sqlite`).
- Filtros avançados por preço, distância e gênero musical.
- Sistema de favoritos.
- Integração com IA para status em tempo real.

## 🛠️ Stack Técnica
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

| Camada | Tecnologia |
|---|---|
| Frontend | React Native + Expo + TypeScript |
| Navegação | Expo Router (file-based) |
| Backend | Supabase (Auth, PostgreSQL, Storage) |
| Estado | TanStack Query (servidor) + Zustand (UI) |
| Formulários | React Hook Form + Zod |
| Estilo | NativeWind (Tailwind) |
| Segurança | Row Level Security (Supabase) + expo-secure-store |

## 🏗️ Arquitetura

O projeto segue o padrão **Feature-First com MVVM simplificado**, organizado em camadas:

1. **Apresentação (`src/app/`)** — rotas finas do Expo Router.
2. **Features (`src/features/`)** — módulos independentes (auth, events, artists, profile).
3. **Dados e Infraestrutura (`src/lib/`)** — configuração de Supabase, TanStack Query, SecureStore.
4. **Transversais** — components, hooks, stores, types, utils, assets e styles.

### 📁 Estrutura de Pastas

![Estrutura do projeto](https://github.com/user-attachments/assets/2b56c38f-9fcf-45e0-8a7c-6cee5f74186c)

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- Node.js (versão LTS)
- App Expo Go no celular (Android ou iOS)
- Conta gratuita em [expo.dev](https://expo.dev)
- Projeto criado no [Supabase](https://supabase.com)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/VictorLemos1000/role-certo.git

# 2. Entre na pasta
cd role-certo

# 3. Instale as dependências
npm install

# 4. Inicie o servidor Expo
npx expo start
