import React, { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, GitFork, Code2, ExternalLink, FolderGit2, ArrowUpRight } from 'lucide-react';

interface GitHubSectionProps {
  isVisible: boolean;
}

interface LanguageStat {
  name: string;
  percentage: number;
  color: string;
}

const DEFAULT_LANGUAGES: LanguageStat[] = [
  { name: 'Python', percentage: 45, color: 'bg-yellow-500' },
  { name: 'JavaScript', percentage: 25, color: 'bg-yellow-400' },
  { name: 'TypeScript', percentage: 15, color: 'bg-blue-500' },
  { name: 'HTML/CSS', percentage: 10, color: 'bg-orange-500' },
  { name: 'Other', percentage: 5, color: 'bg-gray-400' },
];

const LANGUAGE_COLORS: Record<string, string> = {
  Python: 'bg-yellow-500',
  JavaScript: 'bg-yellow-400',
  TypeScript: 'bg-blue-500',
  HTML: 'bg-orange-500',
  CSS: 'bg-indigo-500',
  'Jupyter Notebook': 'bg-orange-400',
};

const GitHubSection: React.FC<GitHubSectionProps> = ({ isVisible }) => {
  const [repoCount, setRepoCount] = useState<number>(44);
  const [languages, setLanguages] = useState<LanguageStat[]>(DEFAULT_LANGUAGES);
  const [isLive, setIsLive] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadGitHubStats = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/kjeevankumar', { signal: controller.signal }),
          fetch('https://api.github.com/users/kjeevankumar/repos?sort=updated&per_page=100', {
            signal: controller.signal,
          }),
        ]);

        if (!userRes.ok) return;
        const userData = await userRes.json();
        if (typeof userData.public_repos === 'number') {
          setRepoCount(userData.public_repos);
          setIsLive(true);
        }

        if (reposRes.ok) {
          const repos = await reposRes.json();
          if (Array.isArray(repos) && repos.length > 0) {
            const counts: Record<string, number> = {};
            let total = 0;
            for (const repo of repos) {
              if (!repo.fork && repo.language) {
                counts[repo.language] = (counts[repo.language] || 0) + 1;
                total += 1;
              }
            }

            if (total > 0) {
              const sorted = Object.entries(counts)
                .sort((a, b) => b[1] - a[1]);
              const top4 = sorted.slice(0, 4);
              const otherCount = sorted.slice(4).reduce((sum, [, c]) => sum + c, 0);

              const computed: LanguageStat[] = top4.map(([name, count]) => ({
                name,
                percentage: Math.max(1, Math.round((count / total) * 100)),
                color: LANGUAGE_COLORS[name] || 'bg-primary',
              }));

              if (otherCount > 0) {
                const topSum = computed.reduce((s, item) => s + item.percentage, 0);
                const remainder = Math.max(1, 100 - topSum);
                computed.push({ name: 'Other', percentage: remainder, color: 'bg-gray-400' });
              }

              setLanguages(computed);
            }
          }
        }
      } catch {
        // Keep verified fallback metrics when offline or rate-limited
      }
    };

    loadGitHubStats();
    return () => controller.abort();
  }, []);

  const pinnedRepos = [
    {
      name: 'DocPilotAI',
      tag: 'Multi-Agent RAG',
      url: 'https://github.com/kjeevankumar/DocPilotAI'
    },
    {
      name: 'AI-Calling-Sales-agent-',
      tag: 'Voice Telephony',
      url: 'https://github.com/kjeevankumar/AI-Calling-Sales-agent-'
    },
    {
      name: 'Agentic-Chatbot',
      tag: 'LangGraph Workflows',
      url: 'https://github.com/kjeevankumar/Agentic-Chatbot'
    }
  ];

  return (
    <section id="github" data-animate className="section-container bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-badge">Open Source</span>
          <h2 className="section-title">GitHub Activity</h2>
          <p className="section-subtitle">
            Public source code, modular repositories, and primary language footprint
          </p>
        </div>

        <div className={`grid lg:grid-cols-2 gap-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Profile & Pinned Repos Card */}
          <Card className="card-premium">
            <CardContent className="p-5 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center">
                      <Github className="w-7 h-7 text-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">@kjeevankumar</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                        <GitFork className="w-3.5 h-3.5 text-primary" />
                        {repoCount} Public Repositories
                      </p>
                    </div>
                  </div>
                  {isLive && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      Live GitHub Data
                    </span>
                  )}
                </div>

                <div className="space-y-2.5 mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Pinned Repositories
                  </p>
                  {pinnedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-xl bg-secondary/50 hover:bg-primary/10 border border-border/50 hover:border-primary/30 transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FolderGit2 className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                          {repo.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs px-2 py-0.5 rounded-md bg-background text-muted-foreground font-medium">
                          {repo.tag}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <a
                href="https://github.com/kjeevankumar?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-semibold group">
                  <Github className="w-5 h-5 mr-2" />
                  Browse All Repositories
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </CardContent>
          </Card>

          {/* Languages Card */}
          <Card className="card-premium">
            <CardContent className="p-5 sm:p-8">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-primary" />
                Repository Language Mix
              </h3>

              <div className="h-4 rounded-full overflow-hidden flex mb-8">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className={`${lang.color} transition-all duration-500 hover:opacity-80`}
                    style={{ width: `${lang.percentage}%` }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>

              <div className="space-y-4">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${lang.color}`} />
                      <span className="text-sm text-foreground font-medium">{lang.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground">{lang.percentage}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;
