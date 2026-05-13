import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const htmlFilesDir = path.join(__dirname, '../public/html-files');
const outputFilePath = path.join(__dirname, '../public/fileList.json');

// 标签映射规则：关键词 -> 标签
const tagRules = [
  { keywords: ['skill', 'opencode', 'gitea', 'wiki', 'server', 'guide', 'tutorial', 'doc'], tag: '开发' },
  { keywords: ['ai', 'openagent', 'agent', 'llm', 'gpt', 'grok'], tag: 'AI' },
  { keywords: ['product', '产品', '设计', 'architecture', '架构', 'diagram', '示意图'], tag: '产品' },
  { keywords: ['emergency', '应急', '管理', '治理', '运营', '角色', '层级'], tag: '应急管理' },
  { keywords: ['enterprise', '企业', 'business', '商业化', 'b端', 'g端'], tag: '企业' },
  { keywords: ['dashboard', '报表', '报告', 'report', '数据', '可视化', '图表', 'insights'], tag: '数据展示' },
  { keywords: ['demo', '示例', 'showcase', 'preview'], tag: '示例' },
  { keywords: ['tax', '财税', 'invoice', '会计', 'financial'], tag: '财税' },
  { keywords: ['recruit', '招聘', 'linkedin', 'talent'], tag: '招聘' },
  { keywords: ['interactive', '交互', 'article', '文章', '内容'], tag: '内容' },
];

// 根据文件名自动生成标签
function generateTags(fileName) {
  const tags = new Set();
  const lowerName = fileName.toLowerCase();
  
  for (const rule of tagRules) {
    for (const keyword of rule.keywords) {
      if (lowerName.includes(keyword.toLowerCase())) {
        tags.add(rule.tag);
        break;
      }
    }
  }
  
  // 如果没有匹配到任何标签，归类为"其他"
  if (tags.size === 0) {
    tags.add('其他');
  }
  
  return Array.from(tags);
}

function getFiles() {
  try {
    const files = fs.readdirSync(htmlFilesDir);
    const fileList = files
      .filter(file => file.endsWith('.html'))
      .map(file => {
        const stats = fs.statSync(path.join(htmlFilesDir, file));
        return {
          name: file,
          ctime: stats.birthtime,
          tags: generateTags(file)
        };
      })
      .sort((a, b) => b.ctime.getTime() - a.ctime.getTime());
    
    fs.writeFileSync(outputFilePath, JSON.stringify(fileList, null, 2));
    console.log('Successfully generated fileList.json');
  } catch (err) {
    console.error('Error generating file list:', err);
  }
}

getFiles();
