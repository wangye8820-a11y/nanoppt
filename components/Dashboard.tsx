import React from 'react';
import { motion } from 'framer-motion';

interface DashboardProps {
  onCreateBlank: () => void;
  onUseTemplate: () => void;
  onImportPPT: () => void;
}

const StatCard: React.FC<{
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
}> = ({ label, value, icon, trend }) => (
  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex items-start justify-between hover:border-blue-500/30 transition-all duration-300">
    <div>
      <p className="text-xs text-zinc-500 uppercase tracking-widest mb-2">{label}</p>
      <h3 className="text-3xl font-bold text-white">{value}</h3>
      {trend && <p className="text-xs text-green-400 mt-1">{trend}</p>}
    </div>
    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
      {icon}
    </div>
  </div>
);

const recentProjects = [
  { name: 'Q2 季度战略汇报', date: '2026-05-22', slides: 24, status: '已完成' },
  { name: '新产品发布会', date: '2026-05-20', slides: 18, status: '进行中' },
  { name: '投资人路演 2026', date: '2026-05-18', slides: 32, status: '已完成' },
  { name: '技术架构评审', date: '2026-05-15', slides: 15, status: '草稿' },
  { name: '校园招聘宣讲', date: '2026-05-12', slides: 12, status: '已完成' },
];

const statusColors: Record<string, string> = {
  '已完成': 'bg-green-500/20 text-green-400',
  '进行中': 'bg-blue-500/20 text-blue-400',
  '草稿': 'bg-zinc-500/20 text-zinc-400',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const Dashboard: React.FC<DashboardProps> = ({ onCreateBlank, onUseTemplate, onImportPPT }) => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-white">工作台</h1>
          <p className="text-zinc-500 mt-1">欢迎回来，继续你的创作之旅</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          <motion.div variants={itemVariants}>
            <StatCard
              label="项目总数"
              value="47"
              trend="+3 本月"
              icon={
                <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              }
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              label="本月创建"
              value="12"
              trend="+20% vs 上月"
              icon={
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              }
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              label="AI 生成次数"
              value="89"
              trend="本月"
              icon={
                <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              }
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              label="存储用量"
              value="2.4 GB"
              trend="共 10 GB"
              icon={
                <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              }
            />
          </motion.div>
        </motion.div>

        {/* Main Grid: Recent Projects + Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
          >
            <h2 className="text-lg font-bold text-white mb-6">最近项目</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-zinc-500 text-xs uppercase tracking-wider border-b border-white/10">
                    <th className="text-left pb-3 font-medium">项目名称</th>
                    <th className="text-left pb-3 font-medium">创建日期</th>
                    <th className="text-left pb-3 font-medium">幻灯片</th>
                    <th className="text-left pb-3 font-medium">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProjects.map((p, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 text-white font-medium">{p.name}</td>
                      <td className="py-3 text-zinc-400">{p.date}</td>
                      <td className="py-3 text-zinc-400">{p.slides}</td>
                      <td className="py-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${statusColors[p.status] || 'bg-zinc-500/20 text-zinc-400'}`}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col"
          >
            <h2 className="text-lg font-bold text-white mb-6">快速操作</h2>
            <div className="flex flex-col gap-4 flex-1">
              <button
                onClick={onCreateBlank}
                className="flex items-center gap-4 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-white font-medium text-sm">新建空白项目</p>
                  <p className="text-zinc-500 text-xs">从零开始创建演示文稿</p>
                </div>
              </button>

              <button
                onClick={onUseTemplate}
                className="flex items-center gap-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 hover:border-purple-500/40 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zm12 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-white font-medium text-sm">使用模板</p>
                  <p className="text-zinc-500 text-xs">从模板库选择精美模板</p>
                </div>
              </button>

              <button
                onClick={onImportPPT}
                className="flex items-center gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 hover:border-amber-500/40 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-white font-medium text-sm">导入 PowerPoint</p>
                  <p className="text-zinc-500 text-xs">上传现有 PPT 进行编辑</p>
                </div>
              </button>
            </div>

            {/* Storage bar */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="flex justify-between text-xs text-zinc-500 mb-2">
                <span>存储空间</span>
                <span>2.4 GB / 10 GB</span>
              </div>
              <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" style={{ width: '24%' }}></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};