import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
}

interface KnowledgeItem {
  keywords: string[];
  answer: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.scss',
})
export class Chatbot {
  isOpen = signal(false);

  userInput = '';

  messages = signal<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! Welcome to Modern Minds Digital. I am your virtual assistant. How can I help you today?',
    },
  ]);

  quickQuestions = [
    'What services do you offer?',
    'How much does a website cost?',
    'Do you provide SEO?',
    'Do you work worldwide?',
    'How can I start a project?',
  ];

  private knowledgeBase: KnowledgeItem[] = [
    {
      keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening'],
      answer:
        'Hello! Welcome to Modern Minds Digital. How can I assist you with your digital growth today?',
    },

    {
      keywords: ['service', 'services', 'what do you do', 'offerings'],
      answer:
        'We offer six core services: Website Design & Development, SEO, Google Ads & PPC, Social Media Marketing, Email Marketing, and Lead Generation & Marketing Automation. Which service interests you?',
    },

    {
      keywords: ['website', 'web development', 'web design', 'build a website'],
      answer:
        'We provide professional website design and development services, including modern business websites and ecommerce experiences. We would love to understand your requirements. Visit our Contact page to discuss your project.',
    },

    {
      keywords: ['seo', 'search engine', 'google ranking', 'organic traffic'],
      answer:
        'Our SEO services focus on improving search visibility, attracting relevant organic traffic and helping businesses grow their online presence.',
    },

    {
      keywords: ['google ads', 'ppc', 'paid ads', 'advertising', 'paid advertising'],
      answer:
        'We offer Google Ads and PPC campaign services to help businesses reach relevant audiences and generate potential leads through paid advertising.',
    },

    {
      keywords: ['social media', 'instagram', 'facebook', 'linkedin', 'social marketing'],
      answer:
        'Our Social Media Marketing service helps businesses build their online presence, connect with audiences and develop a consistent social media strategy.',
    },

    {
      keywords: ['email marketing', 'email campaigns', 'newsletter'],
      answer:
        'We provide email marketing services, including campaign planning, audience communication and email automation strategies.',
    },

    {
      keywords: ['lead generation', 'leads', 'automation', 'marketing automation'],
      answer:
        'Our Lead Generation and Marketing Automation services focus on attracting potential customers and creating structured processes to manage and nurture leads.',
    },

    {
      keywords: ['price', 'pricing', 'cost', 'charges', 'how much', 'budget'],
      answer:
        'Project pricing depends on your requirements, complexity and scope. We prepare project-specific proposals rather than quoting one fixed price for every business. Contact us to discuss your budget and requirements.',
    },

    {
      keywords: ['worldwide', 'international', 'countries', 'global', 'location'],
      answer:
        'Yes! Modern Minds Digital is building its services for businesses worldwide. We welcome enquiries from startups, small and medium businesses, ecommerce stores and professional service providers.',
    },

    {
      keywords: [
        'start project',
        'start a project',
        'get started',
        'hire you',
        'work with you',
        'consultation',
      ],
      answer:
        'Wonderful! We would love to hear about your project. Visit our Contact page and share your business goals, required services and project details. Our team can then review your enquiry.',
    },

    {
      keywords: ['contact', 'email', 'reach you', 'talk to', 'speak to'],
      answer:
        'You can reach us through our Contact page. Share your name, email address and project requirements so our team can review your enquiry.',
    },

    {
      keywords: ['process', 'how do you work', 'workflow', 'steps'],
      answer:
        'Our general approach follows four stages: Discover, Strategize, Execute and Optimize. We first understand your goals, develop a strategy, implement the work and continuously look for improvements.',
    },

    {
      keywords: ['startup', 'small business', 'ecommerce', 'shop', 'business'],
      answer:
        'We aim to support startups, small and medium businesses, ecommerce stores and professional service providers with digital growth solutions.',
    },

    {
      keywords: ['thank you', 'thanks', 'thank'],
      answer: 'You are very welcome! Feel free to ask me anything else about Modern Minds Digital.',
    },

    {
      keywords: ['bye', 'goodbye', 'see you'],
      answer:
        'Thank you for visiting Modern Minds Digital. We hope to work with you soon. Have a wonderful day!',
    },
  ];

  toggleChat(): void {
    this.isOpen.update((value) => !value);
  }

  closeChat(): void {
    this.isOpen.set(false);
  }

  sendMessage(): void {
    const message = this.userInput.trim();

    if (!message) {
      return;
    }

    this.addMessage('user', message);

    this.userInput = '';

    const response = this.findAnswer(message);

    this.addMessage('bot', response);
  }

  selectQuestion(question: string): void {
    this.userInput = question;
    this.sendMessage();
  }

  private addMessage(sender: 'bot' | 'user', text: string): void {
    this.messages.update((current) => [
      ...current,
      {
        id: current.length + 1,
        sender,
        text,
      },
    ]);
  }

  private findAnswer(message: string): string {
    const normalizedMessage = message.toLowerCase();

    let bestMatch: KnowledgeItem | undefined;
    let highestScore = 0;

    for (const item of this.knowledgeBase) {
      let score = 0;

      for (const keyword of item.keywords) {
        if (normalizedMessage.includes(keyword)) {
          score++;
        }
      }

      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch) {
      return bestMatch.answer;
    }

    return 'I am sorry, I could not find a suitable answer to that question. Please visit our Contact page so our team can assist you with your enquiry.';
  }

  resetChat(): void {
    this.messages.set([
      {
        id: 1,
        sender: 'bot',
        text: 'Hello again! Welcome to Modern Minds Digital. How can I help you today?',
      },
    ]);
  }
}
