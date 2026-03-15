import { withServerAlias } from '@/utils/withServerAlias';

export default function AppLogo() {
    return <img src={withServerAlias('/images/logo_usmp.svg')} alt="Logo USMP" className="mx-auto block h-full" />;
}
