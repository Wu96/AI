import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, CompletedTask, AvailableTask, UserProfile, Notification } from '../types';
import { MOCK_ORDERS, MOCK_COMPLETED_TASKS, MOCK_AVAILABLE_TASKS, MOCK_PROFILE } from '../constants';

interface MainContextType {
  orders: Order[];
  completedTasks: CompletedTask[];
  availableTasks: AvailableTask[];
  userProfile: UserProfile;
  notifications: Notification[];
  applyForTask: (taskId: string) => void;
  generateProject: (title: string, category: string, prompt: string) => void;
  completeOrder: (orderId: string) => void;
  addNotification: (title: string, message: string, type: Notification['type']) => void;
  markAsRead: (id: string) => void;
}

const MainContext = createContext<MainContextType | undefined>(undefined);

export const MainProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [completedTasks, setCompletedTasks] = useState<CompletedTask[]>(MOCK_COMPLETED_TASKS);
  const [availableTasks, setAvailableTasks] = useState<AvailableTask[]>(MOCK_AVAILABLE_TASKS);
  const [userProfile, setUserProfile] = useState<UserProfile>(MOCK_PROFILE);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (title: string, message: string, type: Notification['type']) => {
    const newNote: Notification = {
      id: `note-${Date.now()}`,
      title,
      message,
      type,
      timestamp: '刚刚',
      isRead: false,
    };
    setNotifications((prev) => [newNote, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const applyForTask = (taskId: string) => {
    const task = availableTasks.find((t) => t.id === taskId);
    if (!task) return;

    const newOrder: Order = {
      id: `order-${Date.now()}`,
      title: task.title,
      category: task.category,
      imageUrl: task.client.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKp2rZ9V_RzU9m_L-8yv3hL_K6Z8n5y9w4v6Q',
      progress: 0,
      statusText: '等待开工',
      price: task.priceValue,
      client: {
        name: task.client.name,
        initials: task.client.name.split(' ').map(n => n[0]).join(''),
        deadline: '3天后',
      },
    };

    setOrders((prev) => [newOrder, ...prev]);
    setAvailableTasks((prev) => prev.filter((t) => t.id !== taskId));
    addNotification('任务申请成功', `您已成功申请项目：${task.title}`, 'order');
  };

  const generateProject = (title: string, category: string, prompt: string) => {
    const newOrder: Order = {
      id: `gen-${Date.now()}`,
      title: title || '未命名 AI 项目',
      category: category || 'AI 生成',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBORNIE8c3ZQYQbqSeii3WGZw9ExQGiy4ty1noskt4deCrzGlfNZYcV--xCb8gsuKLDzG8fwhRxRZ7vYw6DELJqQ81IwHAQ1GQgbZLOBEJrPvqzA7Uz3bHziBZbvILNJ9BtyxRJuWZFMdFCKKZwR9OXI9hQnuJF7Wg4pNCKTmrCP7_ld4AUGFQilTblvZPI-AQe-lfc8v51XXWP_GuiI21ir49sXZV16cnxNl__ir7aFMIFa9ZbsNLvOfiVwGxMi_XqiuQwUcs6Hfds',
      progress: 10,
      statusText: 'AI 引擎初始化中',
      price: 500, // Fixed price for self-generated
      client: {
        name: '自我发起',
        initials: 'AI',
        deadline: '无',
      },
    };

    setOrders((prev) => [newOrder, ...prev]);
    addNotification('AI 项目启动', `Prompt: ${prompt.slice(0, 20)}...`, 'system');
  };

  const completeOrder = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    const completed: CompletedTask = {
      id: `c-${Date.now()}`,
      title: order.title,
      company: order.client.name,
      deliveryDate: '刚刚',
      price: `¥${order.price.toLocaleString()}`,
      imageUrl: order.imageUrl,
    };

    setCompletedTasks((prev) => [completed, ...prev]);
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    
    // Update profile stats
    setUserProfile(prev => {
      const currentIncome = parseInt(prev.stats.totalIncome.replace(/[¥,]/g, ''));
      const newIncome = currentIncome + order.price;
      const currentTasks = parseInt(prev.stats.completedTasks.replace(/,/g, ''));
      
      return {
        ...prev,
        stats: {
          ...prev.stats,
          totalIncome: `¥${newIncome.toLocaleString()}`,
          completedTasks: (currentTasks + 1).toLocaleString(),
        }
      };
    });

    addNotification('项目已完成', `收益 ${completed.price} 已加入您的账户`, 'payment');
  };

  return (
    <MainContext.Provider
      value={{
        orders,
        completedTasks,
        availableTasks,
        userProfile,
        notifications,
        applyForTask,
        generateProject,
        completeOrder,
        addNotification,
        markAsRead,
      }}
    >
      {children}
    </MainContext.Provider>
  );
};

export const useMain = () => {
  const context = useContext(MainContext);
  if (context === undefined) {
    throw new Error('useMain must be used within a MainProvider');
  }
  return context;
};
