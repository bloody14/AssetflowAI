import React, { useState, useEffect, useRef } from 'react';
import { Database, FileText, Activity, Terminal, ShieldAlert, ArrowRight, Check } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { PageHeader } from '../../components/ui/PageHeader';

export const AssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    
    const userReq = { type: 'request', content: text, id: Date.now().toString() };
    setMessages(prev => [...prev, userReq]);
    setInput('');
    setIsProcessing(true);

    // Simulate system processing steps
    await new Promise(r => setTimeout(r, 600));
    setMessages(prev => [...prev, { type: 'system', content: 'QUERYING ASSET REGISTRY...', id: Date.now().toString() }]);
    
    await new Promise(r => setTimeout(r, 500));
    setMessages(prev => [...prev, { type: 'system', content: 'SCANNING POLICY VECTORS [compliance_v3]...', id: Date.now().toString() }]);

    await new Promise(r => setTimeout(r, 800));
    setIsProcessing(false);

    // Generate output block
    let response: any = {
      type: 'report',
      id: (Date.now() + 1).toString(),
      summary: "Analysis complete. Standard operational parameters apply.",
    };

    if (text.toLowerCase().includes('transfer') || text.toLowerCase().includes('move')) {
      response.summary = "Cross-department transfer identified. Approval routing required per Policy 4.2.";
      response.sources = [
        { type: 'POLICY', name: 'Transfer_Protocol_v4.2.pdf', context: 'Requires destination manager approval.' }
      ];
      response.action = {
        title: 'EXECUTE TRANSFER REQUEST',
        asset: 'LAP-001 (Dell Latitude)',
        route: 'Engineering → Marketing',
        checks: ['Asset Available: ✓', 'Permission: ✓', 'Policy: ✓'],
        auth: 'PENDING_MANAGER_SIG'
      };
    } else {
      response.summary = "No anomalies detected in query context. Returning generic asset status.";
      response.sources = [
        { type: 'DATABASE', name: 'tbl_assets', context: 'Filtered by active status' }
      ];
    }
    
    setMessages(prev => [...prev, response]);
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] bg-paper-mint font-sans flex flex-col">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col h-full space-y-6">
        
        <PageHeader 
          eyebrow="INTELLIGENCE"
          heading="OPERATIONAL INTELLIGENCE CONSOLE"
          subheading="System query and autonomous action routing."
          actions={
            <div className="text-[10px] font-mono text-asset-teal border border-asset-teal px-2 py-1 bg-white uppercase tracking-widest font-bold">
               SYSTEM SECURE • AI ACTIVE
            </div>
          }
        />

        {/* Console Log Area */}
        <div className="flex-1 bg-white border border-soft-sage overflow-y-auto p-0 flex flex-col min-h-[500px]">
          {messages.length === 0 ? (
            <div className="p-12 flex flex-col items-center justify-center flex-1 text-soft-sage">
               <Terminal size={32} className="mb-4 opacity-50" />
               <p className="font-mono text-[12px] uppercase tracking-widest">Awaiting Operator Input...</p>
            </div>
          ) : (
            <div className="p-6 flex flex-col gap-8">
              {messages.map((msg, i) => (
                <div key={msg.id || i}>
                  
                  {msg.type === 'request' && (
                    <div className="border-l-2 border-deep-ink pl-4 py-1">
                      <div className="text-[10px] font-mono text-soft-sage uppercase tracking-widest mb-1">USER REQUEST</div>
                      <div className="text-[14px] font-medium text-deep-ink">{msg.content}</div>
                    </div>
                  )}

                  {msg.type === 'system' && (
                    <div className="pl-4 py-1 font-mono text-[11px] text-deep-teal flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-asset-teal animate-pulse" />
                      {msg.content}
                    </div>
                  )}

                  {msg.type === 'report' && (
                    <div className="mt-4 border border-soft-sage bg-paper-mint/30">
                      <div className="p-3 border-b border-soft-sage bg-forest flex items-center gap-2">
                        <Activity size={14} className="text-paper-mint" />
                        <h3 className="text-[10px] font-mono font-bold text-paper-mint uppercase tracking-widest">Intelligence Report</h3>
                      </div>
                      
                      <div className="p-5 space-y-5">
                        <div>
                          <div className="text-[10px] font-mono text-soft-sage uppercase tracking-widest mb-1.5">Result</div>
                          <div className="text-[13px] text-deep-ink font-medium">{msg.summary}</div>
                        </div>
                        
                        {msg.sources && (
                          <div>
                            <div className="text-[10px] font-mono text-soft-sage uppercase tracking-widest mb-2">Sources Retrieved</div>
                            <div className="flex flex-col gap-2">
                              {msg.sources.map((s:any, idx:number) => (
                                <div key={idx} className="flex items-start gap-3 bg-white p-3 border border-soft-sage">
                                   <span className="text-[10px] font-mono font-bold text-asset-teal bg-paper-mint px-1.5 border border-asset-teal/30">{s.type}</span>
                                   <div className="flex-1">
                                      <div className="text-[12px] font-mono text-deep-ink font-bold">{s.name}</div>
                                      <div className="text-[11px] text-deep-teal mt-0.5">{s.context}</div>
                                   </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {msg.action && (
                          <div className="mt-6 p-5 border border-soft-sage bg-white">
                            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-soft-sage">
                              <ShieldAlert size={16} className="text-amber-600" />
                              <div className="text-[11px] font-mono font-bold text-deep-ink uppercase tracking-widest">Action Preview</div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-6 mb-6">
                               <div>
                                 <span className="text-[10px] font-mono text-soft-sage uppercase block tracking-widest mb-1">Target</span>
                                 <span className="text-[13px] font-bold text-deep-ink">{msg.action.asset}</span>
                               </div>
                               <div>
                                 <span className="text-[10px] font-mono text-soft-sage uppercase block tracking-widest mb-1">Parameters</span>
                                 <span className="text-[13px] text-deep-ink font-mono">{msg.action.route}</span>
                               </div>
                            </div>

                            <div className="mb-6 space-y-1">
                               {msg.action.checks.map((chk:string, idx:number) => (
                                 <div key={idx} className="text-[11px] font-mono text-deep-teal">{chk}</div>
                               ))}
                            </div>

                            <div className="flex gap-3">
                              <Button variant="secondary" className="flex-1 bg-white border-soft-sage text-deep-ink hover:bg-paper-mint font-mono text-[11px] uppercase tracking-widest">
                                Cancel
                              </Button>
                              <Button variant="primary" className="flex-1 bg-asset-teal text-white border-none hover:bg-forest font-mono text-[11px] uppercase tracking-widest">
                                Review & Confirm
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isProcessing && (
                <div className="pl-4 py-1 font-mono text-[11px] text-deep-teal flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-asset-teal animate-pulse" />
                  SYSTEM PROCESSING...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="flex-shrink-0 flex gap-2">
           <input 
             type="text" 
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={(e) => e.key === 'Enter' && handleSend()}
             placeholder="Enter operational query or command..." 
             className="flex-1 bg-white border border-soft-sage px-4 py-3 text-[14px] focus:outline-none focus:border-asset-teal font-mono text-deep-ink placeholder:text-soft-sage transition-colors"
             disabled={isProcessing}
           />
           <Button onClick={() => handleSend()} disabled={!input.trim() || isProcessing} className="px-8 bg-forest text-paper-mint border-none hover:bg-deep-teal font-mono text-[12px] tracking-widest uppercase">
             EXECUTE
           </Button>
        </div>

      </div>
    </div>
  );
};
