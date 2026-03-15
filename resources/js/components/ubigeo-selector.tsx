import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Check, ChevronsUpDown, X } from 'lucide-react';
import { useEffect, useState } from 'react';

// Importar datos de ubigeo
import departments from '@/utils/ubigeo/dep.json';
import districts from '@/utils/ubigeo/dis.json';
import provinces from '@/utils/ubigeo/prov.json';

interface Department {
    id: string;
    name: string;
}

interface Province {
    id: string;
    name: string;
    department_id: string;
}

interface District {
    id: string;
    name: string;
    province_id: string;
    department_id: string;
}

interface UbigeoSelectorProps extends React.ComponentProps<typeof Button> {
    value?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    id?: string;
}

const UbigeoSelector = ({ value = '', onValueChange: onChange, placeholder = 'Seleccionar distrito', className, ...props }: UbigeoSelectorProps) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState<string>('');
    const [searchDepartment, setSearchDepartment] = useState<string>('');
    const [searchProvince, setSearchProvince] = useState<string>('');
    const [currentSearch, setCurrentSearch] = useState<'department' | 'province' | 'district'>('district');

    useEffect(() => {
        if (currentSearch === 'department') {
            setSearch(searchDepartment);
        } else if (currentSearch === 'province') {
            setSearch(searchProvince);
        } else {
            setSearch('');
        }
    }, [searchDepartment, searchProvince, currentSearch]);
    const [selectedDepartment, setSelectedDepartment] = useState<string>('');
    const [selectedProvince, setSelectedProvince] = useState<string>('');
    const [selectedDistrict, setSelectedDistrict] = useState<string>(value);

    // Extraer valores iniciales si hay un valor por defecto
    useEffect(() => {
        if (value && value.length === 6) {
            const deptId = value.substring(0, 2);
            const provId = value.substring(0, 4);

            setSelectedDepartment(deptId);
            setSelectedProvince(provId);
            setSelectedDistrict(value);
        }
    }, [value]);

    const filteredDepartments = departments.filter(
        (department: Department) => department.name.toLowerCase().includes(search.toLowerCase()) || department.id.includes(search),
    );

    const filteredProvinces = provinces.filter(
        (province: Province) =>
            province.department_id === selectedDepartment &&
            (province.name.toLowerCase().includes(search.toLowerCase()) || province.id.includes(search)),
    );

    const filteredDistricts = districts.filter(
        (district: District) =>
            district.province_id === selectedProvince && (district.name.toLowerCase().includes(search.toLowerCase()) || district.id.includes(search)),
    );

    // Búsqueda global en todos los distritos cuando no hay selección
    const filteredAllDistricts = districts.filter(
        (district: District) => district.name.toLowerCase().includes(search.toLowerCase()) || district.id.includes(search),
    );

    const handleDepartmentSelect = (deptId: string) => {
        setSelectedDepartment(deptId);
        setSelectedProvince('');
        setSelectedDistrict('');
        setSearchDepartment('');
        setSearchProvince('');
        setCurrentSearch('province');
        onChange?.('');
    };

    const handleProvinceSelect = (provId: string) => {
        setSelectedProvince(provId);
        setSelectedDistrict('');
        setSearchProvince('');
        setCurrentSearch('district');
        onChange?.('');
    };

    const handleDistrictSelect = (districtId: string) => {
        setSelectedDistrict(districtId);
        onChange?.(districtId);
        setOpen(false);
    };

    const getSelectedText = () => {
        if (!selectedDistrict) return placeholder;

        const district = districts.find((d) => d.id === selectedDistrict);
        if (!district) return placeholder;

        const province = provinces.find((p) => p.id === district.province_id);
        const department = departments.find((d) => d.id === district.department_id);

        return `${district.name}, ${province?.name}, ${department?.name}`;
    };

    const clearSelection = () => {
        setSelectedDepartment('');
        setSelectedProvince('');
        setSelectedDistrict('');
        setSearch('');
        setSearchDepartment('');
        setSearchProvince('');
        setCurrentSearch('district');
        onChange?.('');
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn('w-full justify-between', !selectedDistrict && 'text-muted-foreground', className)}
                    {...props}
                >
                    <div className="truncate">{getSelectedText()}</div>
                    <div className="flex items-center">
                        {selectedDistrict && (
                            <span
                                className="mr-1 flex h-4 w-4 cursor-pointer items-center justify-center text-muted-foreground"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    clearSelection();
                                }}
                            >
                                <X className="h-2 w-2" />
                            </span>
                        )}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </div>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="start">
                <Command shouldFilter={false}>
                    <CommandInput
                        placeholder={
                            !selectedDepartment ? 'Buscar departamento...' : !selectedProvince ? 'Buscar provincia...' : 'Buscar distrito...'
                        }
                        value={search}
                        onValueChange={(value) => {
                            if (!selectedDepartment) {
                                setSearchDepartment(value);
                                setCurrentSearch('department');
                            } else if (!selectedProvince) {
                                setSearchProvince(value);
                                setCurrentSearch('province');
                            } else {
                                setSearch(value);
                                setCurrentSearch('district');
                            }
                        }}
                    />
                    <CommandList>
                        <CommandEmpty>
                            {search
                                ? !selectedDepartment
                                    ? 'No se encontraron departamentos.'
                                    : !selectedProvince
                                      ? 'No se encontraron provincias.'
                                      : 'No se encontraron distritos.'
                                : !selectedDepartment
                                  ? 'Seleccione un departamento.'
                                  : !selectedProvince
                                    ? 'Seleccione una provincia.'
                                    : 'Seleccione un distrito.'}
                        </CommandEmpty>

                        {/* Mostrar departamentos si no hay departamento seleccionado */}
                        {!selectedDepartment && (
                            <CommandGroup heading="Departamentos">
                                {(search ? filteredDepartments : departments).map((department: Department) => (
                                    <CommandItem key={department.id} value={department.id} onSelect={() => handleDepartmentSelect(department.id)}>
                                        <Check className={cn('mr-2 h-4 w-4', selectedDepartment === department.id ? 'opacity-100' : 'opacity-0')} />
                                        {department.name}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        )}

                        {/* Mostrar provincias si hay departamento seleccionado pero no provincia */}
                        {selectedDepartment && !selectedProvince && (
                            <CommandGroup heading="Provincias">
                                <CommandItem
                                    value="back"
                                    onSelect={() => {
                                        setSelectedDepartment('');
                                        setSelectedProvince('');
                                        setSelectedDistrict('');
                                        setSearchDepartment('');
                                        setSearchProvince('');
                                        setCurrentSearch('department');
                                    }}
                                >
                                    ← Volver a departamentos
                                </CommandItem>
                                {(search
                                    ? filteredProvinces
                                    : provinces.filter((province: Province) => province.department_id === selectedDepartment)
                                ).map((province: Province) => (
                                    <CommandItem key={province.id} value={province.id} onSelect={() => handleProvinceSelect(province.id)}>
                                        <Check className={cn('mr-2 h-4 w-4', selectedProvince === province.id ? 'opacity-100' : 'opacity-0')} />
                                        {province.name}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        )}

                        {/* Mostrar distritos si hay provincia seleccionada o hay búsqueda */}
                        {selectedProvince && (
                            <CommandGroup heading="Distritos">
                                <CommandItem
                                    value="back"
                                    onSelect={() => {
                                        setSelectedProvince('');
                                        setSelectedDistrict('');
                                        setSearchProvince('');
                                        setCurrentSearch('province');
                                    }}
                                >
                                    ← Volver a provincias
                                </CommandItem>
                                {(search
                                    ? filteredDistricts
                                    : districts.filter((district: District) => district.province_id === selectedProvince)
                                ).map((district: District) => (
                                    <CommandItem key={district.id} value={district.id} onSelect={() => handleDistrictSelect(district.id)}>
                                        <Check className={cn('mr-2 h-4 w-4', selectedDistrict === district.id ? 'opacity-100' : 'opacity-0')} />
                                        <div>
                                            <div>{district.name}</div>
                                            <div className="text-xs text-muted-foreground">
                                                {district.id} - {provinces.find((p) => p.id === district.province_id)?.name},{' '}
                                                {departments.find((d) => d.id === district.department_id)?.name}
                                            </div>
                                        </div>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        )}

                        {/* Búsqueda global de distritos cuando no hay selección */}
                        {!selectedDepartment && search && (
                            <CommandGroup heading="Distritos encontrados">
                                {filteredAllDistricts.map((district: District) => (
                                    <CommandItem key={district.id} value={district.id} onSelect={() => handleDistrictSelect(district.id)}>
                                        <Check className={cn('mr-2 h-4 w-4', selectedDistrict === district.id ? 'opacity-100' : 'opacity-0')} />
                                        <div>
                                            <div>{district.name}</div>
                                            <div className="text-xs text-muted-foreground">
                                                {district.id} - {provinces.find((p) => p.id === district.province_id)?.name},{' '}
                                                {departments.find((d) => d.id === district.department_id)?.name}
                                            </div>
                                        </div>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        )}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

export default UbigeoSelector;
