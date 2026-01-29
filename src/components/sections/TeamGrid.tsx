import Image from "next/image"

interface TeamMember {
    name: string
    role: string
    specialty?: string
    imageStr?: string
}

interface TeamGridProps {
    members: TeamMember[]
}

export function TeamGrid({ members }: TeamGridProps) {
    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {members.map((member, idx) => (
                <div key={idx} className="group">
                    <div className="relative aspect-[3/4] mb-4 rounded-xl overflow-hidden bg-muted">
                        {member.imageStr ? (
                            <Image
                                src={member.imageStr}
                                alt={member.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground/50 bg-secondary/20">
                                Foto
                            </div>
                        )}
                    </div>
                    <h3 className="text-lg font-bold">{member.name}</h3>
                    <p className="text-primary font-medium text-sm mb-1">{member.role}</p>
                    {member.specialty && <p className="text-muted-foreground text-sm">{member.specialty}</p>}
                </div>
            ))}
        </div>
    )
}
