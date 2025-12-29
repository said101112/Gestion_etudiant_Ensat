import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StudentForm } from '@/components/students/student-form';
import { Search, UserPlus, MoreHorizontal, Edit, Trash2, Mail, Phone, Hash } from 'lucide-react';
import studentsRoute from '@/routes/students';

interface Student {
    id: number;
    code_apogee: string;
    nom: string;
    prenom: string;
    telephone: string | null;
    email: string;
    photo_url: string;
    created_at: string;
}

interface IndexProps {
    students: Student[];
}

const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Gestion des Étudiants', href: '/students' },
];

export default function Index({ students }: IndexProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);

    const filteredStudents = students.filter(
        (student) =>
            student.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.code_apogee.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id: number) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) {
            router.delete(studentsRoute.destroy({ student: id }).url, {
                onSuccess: () => alert('Étudiant supprimé avec succès'),
                onError: () => alert('Erreur lors de la suppression'),
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Gestion des Étudiants" />

            <div className="flex flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Étudiants</h1>
                        <p className="text-muted-foreground">
                            Gérez les dossiers des étudiants de l'ENSA Tanger.
                        </p>
                    </div>
                    <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                                <UserPlus className="mr-2 h-4 w-4" />
                                Ajouter un étudiant
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                            <StudentForm onSuccess={() => setIsAddOpen(false)} />
                        </DialogContent>
                    </Dialog>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-xl">
                    <CardHeader className="pb-3 border-b border-border/50">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Liste des étudiants</CardTitle>
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Rechercher (Nom, Apogee, Email...)"
                                    className="pl-10 bg-background/50 border-border/50 focus-visible:ring-blue-500/50"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                                <thead className="[&_tr]:border-b border-border/50 bg-muted/30">
                                    <tr className="transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-16">Photo</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Identité</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Apogée</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground hidden md:table-cell">Contact</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground hidden lg:table-cell">Date d'inscription</th>
                                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {filteredStudents.length > 0 ? (
                                        filteredStudents.map((student) => (
                                            <tr key={student.id} className="border-b border-border/50 transition-colors hover:bg-muted/20">
                                                <td className="p-4 align-middle">
                                                    <Avatar className="h-10 w-10 border border-border/50">
                                                        <AvatarImage src={student.photo_url} alt={`${student.prenom} ${student.nom}`} />
                                                        <AvatarFallback className="bg-blue-100 text-blue-600 font-bold">
                                                            {student.prenom[0]}{student.nom[0]}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <div className="font-semibold text-foreground">{student.prenom} {student.nom}</div>
                                                    <div className="text-xs text-muted-foreground md:hidden">{student.code_apogee}</div>
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <code className="rounded bg-muted px-2 py-0.5 text-xs font-mono font-medium text-blue-600 border border-blue-500/10">
                                                        {student.code_apogee}
                                                    </code>
                                                </td>
                                                <td className="p-4 align-middle hidden md:table-cell">
                                                    <div className="flex flex-col gap-1">
                                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                            <Mail className="h-3 w-3" /> {student.email}
                                                        </div>
                                                        {student.telephone && (
                                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                                <Phone className="h-3 w-3" /> {student.telephone}
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="p-4 align-middle hidden lg:table-cell text-muted-foreground">
                                                    {student.created_at}
                                                </td>
                                                <td className="p-4 align-middle text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-muted">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="w-48">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => setEditingStudent(student)}
                                                                className="cursor-pointer"
                                                            >
                                                                <Edit className="mr-2 h-4 w-4 text-blue-500" /> Modifier
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => handleDelete(student.id)}
                                                                className="cursor-pointer text-destructive focus:text-destructive"
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="p-8 text-center text-muted-foreground">
                                                Aucun étudiant trouvé.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Edit Dialog */}
            <Dialog open={!!editingStudent} onOpenChange={(open) => !open && setEditingStudent(null)}>
                <DialogContent className="sm:max-w-[500px]">
                    {editingStudent && (
                        <StudentForm
                            student={editingStudent}
                            onSuccess={() => setEditingStudent(null)}
                        />
                    )}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
