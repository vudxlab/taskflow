import { useMemo } from 'react';
import { useTaskManager } from '../hooks/useTaskManager';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  Calendar,
  Activity,
} from 'lucide-react';
import { format, subDays, isAfter, isBefore } from 'date-fns';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export function Dashboard() {
  const { allTasks, users, activities } = useTaskManager();

  // Calculate KPIs
  const kpis = useMemo(() => {
    const completedTasks = allTasks.filter((t) => t.status === 'Done');
    const totalTasks = allTasks.length;
    const completionRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;

    const completedOnTime = completedTasks.filter(
      (t) => new Date(t.updatedAt) <= new Date(t.dueDate)
    );
    const onTimeRate = completedTasks.length > 0
      ? (completedOnTime.length / completedTasks.length) * 100
      : 0;

    const overdueTasks = allTasks.filter(
      (t) => new Date(t.dueDate) < new Date() && t.status !== 'Done'
    );

    return {
      completionRate: completionRate.toFixed(1),
      onTimeRate: onTimeRate.toFixed(1),
      overdueTasks: overdueTasks.length,
      totalTasks,
    };
  }, [allTasks]);

  // Tasks by status and priority
  const tasksByStatusAndPriority = useMemo(() => {
    const statuses = ['Todo', 'In Progress', 'In Review', 'Done'];
    return statuses.map((status) => {
      const statusTasks = allTasks.filter((t) => t.status === status);
      return {
        status,
        Low: statusTasks.filter((t) => t.priority === 'Low').length,
        Medium: statusTasks.filter((t) => t.priority === 'Medium').length,
        High: statusTasks.filter((t) => t.priority === 'High').length,
      };
    });
  }, [allTasks]);

  // Tasks by tags
  const tasksByTags = useMemo(() => {
    const tagCount: Record<string, number> = {};
    allTasks.forEach((task) => {
      task.tags.forEach((tag) => {
        tagCount[tag] = (tagCount[tag] || 0) + 1;
      });
    });
    return Object.entries(tagCount)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [allTasks]);

  // Tasks created vs completed over time
  const tasksOverTime = useMemo(() => {
    const days = 7;
    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dateStr = format(date, 'MMM dd');

      const created = allTasks.filter(
        (t) => format(new Date(t.createdAt), 'MMM dd') === dateStr
      ).length;

      const completed = allTasks.filter(
        (t) => t.status === 'Done' && format(new Date(t.updatedAt), 'MMM dd') === dateStr
      ).length;

      data.push({ date: dateStr, created, completed });
    }
    return data;
  }, [allTasks]);

  // Team performance
  const teamPerformance = useMemo(() => {
    return users
      .map((user) => ({
        user,
        completed: allTasks.filter((t) => t.assigneeId === user.id && t.status === 'Done').length,
        total: allTasks.filter((t) => t.assigneeId === user.id).length,
      }))
      .sort((a, b) => b.completed - a.completed);
  }, [allTasks, users]);

  // Upcoming deadlines
  const upcomingDeadlines = useMemo(() => {
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return allTasks
      .filter((t) => {
        const dueDate = new Date(t.dueDate);
        return t.status !== 'Done' && isAfter(dueDate, now) && isBefore(dueDate, nextWeek);
      })
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 5);
  }, [allTasks]);

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-100">Dashboard</h1>
          <p className="text-gray-400 mt-1">Overview of your team's performance and progress</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Task Completion</p>
                <p className="text-3xl font-bold text-gray-100">{kpis.completionRate}%</p>
                <p className="text-xs text-gray-500 mt-1">
                  {allTasks.filter((t) => t.status === 'Done').length} of {kpis.totalTasks} tasks
                </p>
              </div>
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">On-Time Rate</p>
                <p className="text-3xl font-bold text-gray-100">{kpis.onTimeRate}%</p>
                <p className="text-xs text-gray-500 mt-1">Completed by due date</p>
              </div>
              <Clock className="w-12 h-12 text-blue-500" />
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Overdue Tasks</p>
                <p className="text-3xl font-bold text-red-400">{kpis.overdueTasks}</p>
                <p className="text-xs text-gray-500 mt-1">Require attention</p>
              </div>
              <AlertCircle className="w-12 h-12 text-red-500" />
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">In Progress</p>
                <p className="text-3xl font-bold text-gray-100">
                  {allTasks.filter((t) => t.status === 'In Progress').length}
                </p>
                <p className="text-xs text-gray-500 mt-1">Active tasks</p>
              </div>
              <TrendingUp className="w-12 h-12 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stacked Bar Chart */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-lg font-semibold text-gray-100 mb-4">Tasks by Status & Priority</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={tasksByStatusAndPriority}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="status" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '0.5rem',
                  }}
                />
                <Legend />
                <Bar dataKey="Low" stackId="a" fill="#3b82f6" />
                <Bar dataKey="Medium" stackId="a" fill="#f59e0b" />
                <Bar dataKey="High" stackId="a" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-lg font-semibold text-gray-100 mb-4">Tasks by Tags</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tasksByTags}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={(entry) => entry.name}
                >
                  {tasksByTags.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '0.5rem',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-lg font-semibold text-gray-100 mb-4">Task Activity (Last 7 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tasksOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '0.5rem',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="created" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Team Leaderboard */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Team Performance
            </h2>
            <div className="space-y-3">
              {teamPerformance.map((member, index) => (
                <div key={member.user.id} className="flex items-center gap-3">
                  <div className="text-gray-400 font-medium w-6">#{index + 1}</div>
                  <img
                    src={member.user.avatar}
                    alt={member.user.name}
                    className="w-10 h-10 rounded-full border-2 border-gray-700"
                  />
                  <div className="flex-1">
                    <p className="text-gray-100 font-medium">{member.user.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{
                            width: `${member.total > 0 ? (member.completed / member.total) * 100 : 0}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        {member.completed}/{member.total}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Upcoming Deadlines
            </h2>
            <div className="space-y-3">
              {upcomingDeadlines.length > 0 ? (
                upcomingDeadlines.map((task) => {
                  const user = users.find((u) => u.id === task.assigneeId);
                  const daysUntil = Math.ceil(
                    (new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                  );
                  return (
                    <div
                      key={task.id}
                      className="flex items-start justify-between p-3 bg-gray-700/50 rounded-lg border border-gray-600"
                    >
                      <div className="flex-1">
                        <p className="text-gray-100 font-medium text-sm">{task.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {user && (
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-4 h-4 rounded-full"
                            />
                          )}
                          <span className="text-xs text-gray-400">
                            {format(new Date(task.dueDate), 'MMM d, yyyy')}
                          </span>
                        </div>
                      </div>
                      <div className="text-xs font-medium px-2 py-1 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                        {daysUntil}d
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">
                  No upcoming deadlines in the next 7 days
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-lg font-semibold text-gray-100 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {activities.slice(0, 10).map((activity) => {
              const user = users.find((u) => u.id === activity.userId);
              const task = allTasks.find((t) => t.id === activity.taskId);
              if (!user || !task) return null;

              return (
                <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-700/30 rounded-lg transition-colors">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border-2 border-gray-700"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-gray-300">
                      <span className="font-medium text-gray-100">{user.name}</span>{' '}
                      {activity.action}{' '}
                      <span className="font-medium text-gray-100">"{task.title}"</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(new Date(activity.timestamp), 'MMM d, yyyy h:mm a')}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
