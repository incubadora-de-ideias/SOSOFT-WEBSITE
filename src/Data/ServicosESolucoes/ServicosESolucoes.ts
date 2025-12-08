import { Laptop, Smartphone, Cloud, Shield, User, Database, Code, Layout, Settings } from "lucide-react";
import type { Servico } from "../../Types/Types";

export const Servicos: Servico[] = [
  {
    icon: Laptop,
    title: "Desenvolvimento Web",
    desc: "Criação de sites e sistemas personalizados com foco em desempenho, segurança e experiência do usuário.",
    color: "#2B8CAE",
  },
  {
    icon: Smartphone,
    title: "Aplicações Mobile",
    desc: "Soluções móveis para Android e iOS que conectam empresas aos seus clientes de forma prática e moderna.",
    color: "#F19209",
  },
  {
    icon: Cloud,
    title: "Computação em Nuvem",
    desc: "Infraestrutura escalável e segura para armazenar, processar e acessar dados de qualquer lugar.",
    color: "#2B8CAE",
  },
  {
    icon: Shield,
    title: "Segurança Digital",
    desc: "Proteção contra ameaças cibernéticas com soluções de firewall, criptografia e monitoramento.",
    color: "#F19209",
  },
  {
    icon: User,
    title: "Consultoria e Suporte",
    desc: "Acompanhamento técnico e estratégico para garantir o sucesso dos seus projetos digitais.",
    color: "#2B8CAE",
  },
  {
    icon: Database,
    title: "Banco de Dados",
    desc: "Gestão e otimização de bases de dados para garantir performance e confiabilidade dos dados.",
    color: "#F19209",
  },
  {
    icon: Code,
    title: "APIs e Integrações",
    desc: "Desenvolvimento de APIs robustas e sistemas de integração para conectar diferentes plataformas.",
    color: "#2B8CAE",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    desc: "Design de interfaces intuitivas e experiências de usuário que encantam e convertem.",
    color: "#F19209",
  },
  {
    icon: Settings,
    title: "Manutenção e DevOps",
    desc: "Monitoramento contínuo, atualizações e automação de processos para máxima disponibilidade.",
    color: "#2B8CAE",
  },
];
