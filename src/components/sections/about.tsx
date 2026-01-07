import { Card, CardContent } from '@/components/ui/card';
import { personalData, skills } from '@/lib/data';

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '10+', label: 'Apps Built' },
  { value: '5+', label: 'Clients Worked With' },
];

export default function About() {
  return (
    <section id="about" className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-headline">
        About Me
      </h2>
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3 space-y-4 text-lg text-muted-foreground">
          <p>
            My journey into mobile development started with a fascination for how apps can solve real-world problems. Today, I channel that passion into building scalable and user-friendly applications, primarily using Flutter and Kotlin.
          </p>
          <p>
            With a strong foundation in Firebase, I specialize in end-to-end development, from crafting clean UIs to implementing robust backend services. I thrive on turning complex ideas into tangible, production-ready apps that make a difference.
          </p>
          <p>
            As a problem-solver at heart, I am always exploring new technologies to deliver efficient and impactful solutions for clients and users.
          </p>
        </div>
        <div className="md:col-span-2">
          <Card className="glassmorphism">
            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-4xl font-bold text-primary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
