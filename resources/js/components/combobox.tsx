// combobox.tsx

import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import useDebounce from '@/hooks/use-debounce';
import { cn } from '@/lib/utils';
import { PopoverClose } from '@radix-ui/react-popover';
import { Check, ChevronDown, ChevronsUpDown, LoaderIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

interface Props<T extends object> {
    title?: string;
    value?: T;
    valueKey: keyof T;
    disabled?: boolean;
    size?: number;
    renderText: (value: T) => React.ReactNode;
    renderOption?: (value: T) => React.ReactNode;
    onChange?: (value: T) => void;
    searchFn: (search: string, offset: number, size: number) => Promise<T[]>;
}
const ComboBox = <T extends object>({
    title,
    value,
    valueKey,
    disabled = false,
    size = 25,
    renderText,
    renderOption,
    onChange,
    searchFn,
}: Props<T>) => {
    const [search, setSearch] = useState<string>('');
    const [options, setOptions] = useState<T[]>([]);
    const [canLoadMore, setCanLoadMore] = useState<boolean>(true);
    const debouncedsearch = useDebounce<string>(search, 500);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const getOptions = useCallback(async () => {
        setIsLoading(true);
        const searchResult = await searchFn(debouncedsearch || '', 0, size);
        if (searchResult.length === 0 || searchResult.length < size) {
            setCanLoadMore(false);
        }
        setOptions(searchResult);
        setIsLoading(false);
    }, [debouncedsearch, searchFn, size]);

    const getMoreOptions = useCallback(async () => {
        setIsLoading(true);
        const searchResult = await searchFn(debouncedsearch || '', options.length, size);
        if (searchResult.length === 0 || searchResult.length < size) {
            setCanLoadMore(false);
        }
        if (searchResult[searchResult.length - 1][valueKey] === options[options.length - 1][valueKey]) {
            setCanLoadMore(false);
            return;
        }
        setOptions([...options, ...searchResult]);
        setIsLoading(false);
    }, [debouncedsearch, searchFn, options, valueKey, size]);

    useEffect(() => {
        getOptions();
    }, [getOptions]);

    return (
        <Popover modal={true}>
            <PopoverTrigger asChild>
                <Button variant="outline" className={cn('w-full justify-between', !value && 'text-muted-foreground')} disabled={disabled}>
                    <div className="truncate">{value ? renderText(value) : `Seleccionar ${title}`}</div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="min-w-sm p-0" align="start">
                <Command shouldFilter={false}>
                    <CommandInput
                        placeholder={`Buscar ${title}...`}
                        value={typeof search === 'string' ? search : ''}
                        onValueChange={(value) => setSearch(value)}
                    />
                    <CommandList>
                        <CommandEmpty>No item found.</CommandEmpty>
                        <CommandGroup className="max-h-60 overflow-y-auto">
                            <PopoverClose asChild>
                                <div>
                                    {options.map((option) => (
                                        <CommandItem
                                            value={option[valueKey] as string}
                                            key={option[valueKey] as string}
                                            onSelect={() => onChange?.(option)}
                                        >
                                            <Check
                                                className={cn('mr-2 h-4 w-4', option[valueKey] === value?.[valueKey] ? 'opacity-100' : 'opacity-0')}
                                            />
                                            {renderOption ? renderOption(option) : renderText(option)}
                                        </CommandItem>
                                    ))}
                                </div>
                            </PopoverClose>
                            <CommandItem asChild>
                                {canLoadMore && (
                                    <Button variant="ghost" size="sm" className="h-7 w-full" onClick={getMoreOptions} disabled={isLoading}>
                                        {isLoading ? (
                                            <LoaderIcon className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <span className="text-foreground">
                                                Cargar más <ChevronDown className="inline h-4 w-4" />
                                            </span>
                                        )}
                                    </Button>
                                )}
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

export default ComboBox;
