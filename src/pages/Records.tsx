import React, { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Search, AlertCircle, Filter } from 'lucide-react';
import Header from '@components/Header';
import Footer from '@components/Footer';
import ConsultationRecord, { ConsultationRecordData } from '@components/ConsultationRecord';
import { Badge } from '@components/ui/badge';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const mockRecords: ConsultationRecordData[] = [
  {
    id: '1',
    psychologistName: '张晓明',
    psychologistAvatar: 'https://images.pexels.com/photos/5490276/pexels-photo-5490276.jpeg?auto=compress&cs=tinysrgb&w=300',
    date: '2026-01-25',
    time: '14:00',
    duration: '60',
    type: '焦虑情绪咨询',
    status: 'signed',
    clientFeedback: '张老师非常耐心，帮助我分析了焦虑的根源，学到了一些实用的放松技巧。',
    clientRating: 5,
    therapistEvaluation: '来访者能够配合咨询工作并努力实践，建议继续进行认知行为治疗。',
    therapistRating: 5,
    transactionHash: 'Smo5JoLqOPbStwUxY1zAbcEFGH123KlmOpqrS',
    clientSigned: true,
    therapistSigned: true,
  },
  {
    id: '2',
    psychologistName: '李雨婷',
    psychologistAvatar: 'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=300',
    date: '2026-01-20',
    time: '10:00',
    duration: '50',
    type: '婚姻关系咨询',
    status: 'signed',
    clientFeedback: '咨询让我更加理解伴侣的感受，学会了更好的沟通方式。',
    clientRating: 4,
    therapistEvaluation: '夫妻双方有改善意愿，建议进行联合咨询。',
    therapistRating: 4,
    transactionHash: '7xQ2bCdnEfgRhSTUvWxyZ0aBcDeFgHiJkLmNoP',
    clientSigned: true,
    therapistSigned: true,
  },
  {
    id: '3',
    psychologistName: '王建国',
    psychologistAvatar: 'https://images.pexels.com/photos/5490235/pexels-photo-5490235.jpeg?auto=compress&cs=tinysrgb&w=300',
    date: '2026-01-15',
    time: '15:00',
    duration: '60',
    type: '睡眠障碍治疗',
    status: 'pending_signature',
    clientFeedback: '已经能逐渐拥有睡意，继续保持良好的睡眠习惯。',
    clientRating: 4,
    therapistEvaluation: '',
    therapistRating: 0,
    transactionHash: '',
    clientSigned: false,
    therapistSigned: true,
  },
  {
    id: '4',
    psychologistName: '陈思琪',
    psychologistAvatar: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=300',
    date: '2026-01-10',
    time: '09:00',
    duration: '60',
    type: '自我成长咨询',
    status: 'signed',
    clientFeedback: '艺术治疗的方式很新颖，帮助我更好地表达自己的情感。',
    clientRating: 4,
    therapistEvaluation: '来访者表达欲强，来访者展现了积极的心理成长。',
    therapistRating: 4,
    transactionHash: '34aC6dEfGhIjKlmNoPqrStUvWxyZ123456789Ab',
    clientSigned: true,
    therapistSigned: true,
  },
    {
    id: '5',
    psychologistName: '刘伟强',
    psychologistAvatar: 'https://images.pexels.com/photos/5490251/pexels-photo-5490251.jpeg?auto=compress&cs=tinysrgb&w=300',
    date: '2026-01-05',
    time: '16:00',
    duration: '60',
    type: '职业规划咨询',
    status: 'signed',
    clientFeedback: '刘老师的职业规划建议非常专业，让我对未来的发展方向更加清晰。',
    clientRating: 5,
    therapistEvaluation: '来访者职业定位处于自我再认知，已制定短期目标。',
    therapistRating: 5,
    transactionHash: 'E89oPqRsTuVwXyZaBcDeFgHiJkLmNoPqrStUvW',
    clientSigned: true,
    therapistSigned: true,
  },
];

const Records: React.FC = () => {
  const { connected } = useWallet();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'signed' | 'pending'>('all');

  const filteredRecords = mockRecords.filter((record) => {
    const matchesSearch = 
      record.psychologistName.includes(searchQuery) ||
      record.type.includes(searchQuery) ||
      record.id.includes(searchQuery);
      
    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === 'signed' && record.status === 'signed') ||
      (statusFilter === 'pending' && record.status === 'pending_signature');
      
    return matchesSearch && matchesStatus;
  });

  if (!connected) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center py-16">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <AlertCircle className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">请先连接钱包</h2>
              <p className="text-muted-foreground mb-6">
                连接您的 Solana 钱包以查看咨询记录
              </p>
              <WalletMultiButton />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              我的<span className="gradient-text">记录</span>
            </h1>
            <p className="text-muted-foreground">
              所有咨询记录均已被保存
            </p>
          </div>
                    {/* Search & Filters */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-row gap-4">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索咨询师或咨询类型..."
                  className="pl-10 h-12 rounded-xl border-border/50 focus:border-primary"
                />
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <Badge
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  className="cursor-pointer transition-all s
                    statusFilter === 'all' ? 'bg-gradient-primary text-primary-foreground border-none'
                    : 'bg-transparent hover:bg-primary/5 border-border'
                  "
                  onClick={() => setStatusFilter('all')}
                >
                  全部
                </Badge>
                <Badge
                  variant={statusFilter === 'signed' ? 'default' : 'outline'}
                  className="cursor-pointer transition-all s
                    statusFilter === 'signed' ? 'bg-gradient-primary text-primary-foreground border-none'
                    : 'bg-transparent hover:bg-primary/5 border-border'
                  "
                  onClick={() => setStatusFilter('signed')}
                >
                  已确认
                </Badge>
                <Badge
                  variant={statusFilter === 'pending' ? 'default' : 'outline'}
                  className="cursor-pointer transition-all s
                    statusFilter === 'pending' ? 'bg-gradient-primary text-primary-foreground border-none'
                    : 'bg-transparent hover:bg-primary/5 border-border'
                  "
                  onClick={() => setStatusFilter('pending')}
                >
                  待签名
                </Badge>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">
            共 {filteredRecords.length} 条咨询记录
          </p>

          {/* Records List */}
          {filteredRecords.length > 0 ? (
            <div className="space-y-4">
              {filteredRecords.map((record) => (
                <ConsultationRecord key={record.id} record={record} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col bg-primary/5 border-border p-8 rounded-xl">
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <FilterText className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">暂无咨询记录</h3>
                <p className="text-muted-foreground">
                  完成咨询并签名确认后，记录将显示在这里
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Records;