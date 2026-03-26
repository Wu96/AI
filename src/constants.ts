import { Order, CompletedTask, AvailableTask, UserProfile } from './types';

export const MOCK_ORDERS: Order[] = [
  {
    id: '1',
    title: '神经识别系统',
    category: 'Branding Engine',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ9uBOq1oR3o7XbhC26vh2JdPE7LyNXiebhxk97nQqBKK5nnGuGO3bEP6LblI8FjXcABCNJgV7Ut5B7yk96goXbPtiwP_tF5mMEwYL0QtzE03Etdg1hW7GWCzKQ_44n3WpuvCzOhz0nkB-CaOicWLS8k3YZZPfIgCkCN7M8opc-BuND8BVkyJ2ZIEiWPWdKOSLxqVBF7dJpwZHJz-55ApBQELk51KmMSEa0nXTBCP1ihoqgysBvwxWLYcbV-fQTBWmhUuicikOlQjG',
    progress: 75,
    statusText: '设计合成中',
    price: 3200,
    client: {
      name: 'Julian Draxler',
      initials: 'JD',
      deadline: '10月24日',
    },
  },
  {
    id: '2',
    title: '电商流程 AI',
    category: 'UI Automation',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs6hjTyp0q7iBgHdOqp2FgDoTu7Ra37GRT-bdw88Y5DAnAA3Eg3iYK2EAuSUJT7X_eevc317RmyoqkInm-K4KYGK97kRRsbifGtwYrnPWvb_ofeyAuk2JU2Lg8F6as-fH_D-RG61wnb2OJjOKSf1gb_796JOk6K92SvGX607YUT6HW8o2Jz6TaPcGUjvG_8KK-gJ_I7MxSwb7_A-vk-XFeFTluWWr-AZ_SReiDY_jDa8oKjbOpt-EyKpsylt8zkNvWY2EE6tAQKsYV',
    progress: 40,
    statusText: '渲染生成中',
    price: 1500,
    client: {
      name: 'Aria Montgomery',
      initials: 'AM',
      deadline: '10月28日',
    },
  },
];

export const MOCK_COMPLETED_TASKS: CompletedTask[] = [
  {
    id: 'c1',
    title: '建筑可视化',
    company: 'Horizon Devs',
    deliveryDate: '10月12日',
    price: '¥1,200.00',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuYscOxO0znDcjVGXJ-fYWEdqiBBo4JtKtlQFVoijh7psL-34V5m0gYaec5qzG2or_I480pgoZtWLIDtTczfx7bS00aGJUZc8ZLbkJGHIoZJYsiJJYiarZC7MPG2TS6u0hFVgTynl_Z-S8AdTID8KJQk8o22XiX2H--3bTKBbbtBMs1HpD6CY0HXsZiAX--dPrlSMFERExlfYJQ5FMTzApKJTXh3whI6zsWwQowsNThDufyHQNoXmAYs1byCkAv681tYxtjYj09Jrf',
  },
  {
    id: 'c2',
    title: '角色概念艺术',
    company: 'GameSpire',
    deliveryDate: '10月05日',
    price: '¥850.00',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWPfN6GH9qvLIsF2zz8hgC9wtxfeUDi3LxBEtRZex2jsv2naVnWObxFMWvPEQYU21rpWlXA6Gw-9GtzpP9Abj5VQlz6WA8D3NV3Tjlcpdo-aKyO1sD5n1QzIZC1Van0uGQaopI5_cdxuKlTwQkyq3Dnhy5Ze4EEvDL99gRcizK9UOILMW5usytzp3uEynleWbPCqFm689G5866qIktYBPrDduzCHMMsjxbyp4c1cv6eL8NM_RvYR45KJ3ZEQi-vP4zXKoqJ_aZWaWc',
  },
];

export const MOCK_AVAILABLE_TASKS: AvailableTask[] = [
  {
    id: 'a1',
    category: 'Branding',
    title: '现代 Logo 设计',
    priceRange: '¥150 - ¥300',
    priceValue: 250,
    client: {
      name: 'Alex Rivera',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwAYe2MhBuLf-RfYEmQgfUKcY7DmmgaZhN0Hjxnh-TKGTb1-qCYxxIOlsRUndvOWjnHMXKLWGcXM_VrIStYHAqZvwEs1aB3B-KHCUHHyAH8HlIJn80FCBr9AWsdz-791fuyGKCHEtpisXZ0CIGep9Kf9UpppvGUV8COLlP-WPmmzRHL0563f1JdkHC4vEMeVvXA1Hf1WyqI4990Hbz11LziQZ71R-jYgvMoWkA1z9nRBgxsR_sVvcq3NeDUlsc44cCz-t1fMp0B3LA',
      rating: 4.9,
      reviewsCount: 12,
    },
    tags: ['Logo', '极简'],
    isUrgent: true,
  },
  {
    id: 'a2',
    category: 'Product Design',
    title: 'AI 移动应用界面',
    priceRange: '¥800 - ¥1.2k',
    priceValue: 1000,
    client: {
      name: 'Sarah Chen',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh1wwcWJ0EcIN-Nm5RH92qQcF-OP2_6hiydvAip2unKnWW4j8jJ2gYpxXxGRPC1Yzs21_6fcoFlH5hq5rFnqibrnNJDdb2UhVVDqCZS42jKbveUDDsynaLQ8cZi2a6fxC2-fuayWKzlvMeYYhG9H00NTxqI4kd7LJ1jR5GEfu8GqG70kBab0nsaAkI4NzBPV2UxH4nlMvGRWbTpqa1p9fuPouO8LZzjk9MIZmgfMNz5YnNej3LPbuQWdmXw7QB2Rz2EyLBBlb-MZEh',
      rating: 5.0,
      reviewsCount: 48,
    },
    tags: ['Figma', 'AI/ML', '移动端'],
  },
  {
    id: 'a3',
    category: '3D Visualization',
    title: '抽象科技背景',
    priceRange: '¥400 - ¥600',
    priceValue: 500,
    client: {
      name: 'Julian Vane',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ3dCC9AsHx52kjcnyPfgl3x6PQe5-e2L_y50wbxCK8Y0RIEmqGkMiG9HCfvO9sOrW7bGRE5fCM90Y5xBiCL560kJAYU997I8pOvSupiF-5o-xHtF8VhuMZTtQibOs8wweTLS8mHEUcRdHnv9s0FlAkiTEW4AraKlImQ4Dk_58OTwPZuVlupvy3_LeB0YNp1HxvF9R0KqfKowRDUePKMx3VI81bOnWug-CfUGeXCfd0HuDHMIv1Opq8fgWjzmaPUxyqqwE0o1F61rr',
      rating: 4.8,
      reviewsCount: 89,
    },
    tags: ['Blender', '高科技'],
  },
];

export const MOCK_PROFILE: UserProfile = {
  name: '亚历克斯·里维拉',
  title: '高级 AI 视觉架构师',
  bio: '专注生成式品牌识别与神经驱动界面，致力于在数字体验中融合人类直觉与算法精度。',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrfC5-dvLSVtWTUJPd_8HuF6J4i8OLCqEbi7WVwBDghH32aIKb-tVzDZSDwWKcmz2Okaih7SidOLx9VBAPHR5RnmOG-Sv4ckCqjpWKV4spykhVVPnIjaCRItXpraqg6scuhvnfZCLVreCS0fe9SveN-D5Hissnsjc-3ydk2ivqlpd-csGoW6Ji8kj1vvkIvnGcCK8V_ZoBDU9CzRiR-B5pB-8fTa9n2l8TxZolb3MHecjQMOYiD9b3y7Sa-wBA4PGiia8OHllaMhMA',
  rating: 4.95,
  stats: {
    totalIncome: '¥124,850',
    completedTasks: '1,248',
    onTimeRate: '98%',
    satisfaction: 4.95,
  },
  featuredWorks: [
    {
      id: 'w1',
      title: '认知流动力学',
      subtitle: '神经探索 01',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBORNIE8c3ZQYQbqSeii3WGZw9ExQGiy4ty1noskt4deCrzGlfNZYcV--xCb8gsuKLDzG8fwhRxRZ7vYw6DELJqQ81IwHAQ1GQgbZLOBEJrPvqzA7Uz3bHziBZbvILNJ9BtyxRJuWZFMdFCKKZwR9OXI9hQnuJF7Wg4pNCKTmrCP7_ld4AUGFQilTblvZPI-AQe-lfc8v51XXWP_GuiI21ir49sXZV16cnxNl__ir7aFMIFa9ZbsNLvOfiVwGxMi_XqiuQwUcs6Hfds',
      size: 'large',
    },
    {
      id: 'w2',
      title: '涡流标识',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNLUbiBSvBMTLtiyq2gbZwAC5l8KGKmIRPJPMSkKllhb1E28Eo-QoEXIhpC_UAXT3AHnoVe0P8fJuM7e5f_qe9cJT-lzKQXvbpQZzMSmHzbNbrteYVEFPD7V7o-ayKFbQCtUsuTbzclHJHPnza1o9baW1aCMvTiA4aSwMfR3ZiftYY-WK4A0LE7eRyQq1e5EKeEcypHiCZ5jr2Dhf3sJnNTN3wmimbSt6adl6y9HHFlWC3k4BhyGS9EFIqmOYcGWaobE5Lc2iXL4N_',
      size: 'small',
    },
    {
      id: 'w3',
      title: 'Pulse UI',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRnQIceR04OiohncuRiiTZeDA_FVCAIbXU8CPy9qWElACHfAXAeaH995QlVGHdbb0880PSfo6-iHFuiBwOm8T0_MJX1vWndkOw2JedloBbCVomY3yP56Ot3ye4yNA8qobZSjXtbqX6KGI8jDV2JQZpRrSYrIi6vVQrQ3218f9HlBzUdWFV4B3Z-811V6LzH8RqrjSiMprqZhYla5StolX0tC5Ujl34aGnf6J9LgPjoAB7tbyH3O7U3lSZw9M8Ods9HBi413iULih8e',
      size: 'small',
    },
    {
      id: 'w4',
      title: '赛博有机结构',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTIGtDvwuycP8TElycr-GfyN7JAHlIoUEHjsY9iY76kJb6s4KuWquobyDlqwont1n-Gwc2Dg9rQGheqjmeFJ2mvdObf0NKh4NLWeMSn0sESr-YxrzTNOXBcQSZXNJLOvM0LQZYO6c2N7QNytpPNyS-8L8eCigNVkMkWqU2tNeFjwql1MnniIFTZBSPPdE1_wEClX7MRCqRn7ChhR-QhuI52WXCssVTYpkOxovu62wV3oyCBPQDRTQ_vhTKWvFzoGUdcgjneDbzqca2',
      size: 'wide',
    },
  ],
};
