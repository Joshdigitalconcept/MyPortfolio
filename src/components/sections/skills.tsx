import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { skills } from '@/lib/data';

export default function Skills() {
  return (
    <section id="skills" className="bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          My Tech Stack
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <Card key={skill.name} className="flex flex-col items-center text-center p-4 transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="p-2">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-background">
                  <skill.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-lg">{skill.name}</CardTitle>
              </CardHeader>
              <CardContent className="w-full flex-grow flex flex-col justify-end p-2">
                 <p className="text-sm text-muted-foreground mb-4 h-12">
                  {skill.description}
                </p>
                <div>
                  <Progress value={skill.level} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">{skill.level}% Proficient</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
