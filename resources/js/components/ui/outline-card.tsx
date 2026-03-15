import { cn } from "@/lib/utils"
import { Slot } from "@radix-ui/react-slot";

type Props = React.ComponentProps<"div"> & {asChild?: boolean};
export default function OutlineCard({asChild = false, className, ...props }: Props) {

      const Comp = asChild ? Slot : "div"
    return <Comp data-slot="outline-card" className={cn("bg-card text-card-foreground flex flex-col gap-6 py-6 px-6 rounded-xl border border-sidebar-border/70 dark:border-sidebar-border", className)} {...props}>
        {props.children}
    </Comp>;
}
