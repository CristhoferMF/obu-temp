import departamentos from './dep.json';
import provincias from './prov.json';
import distritos from './dis.json';

interface UbigeoInfo {
  departamento: string;
  provincia: string;
  distrito: string;
}

export const getUbigeoInfo = (ubigeo: string): UbigeoInfo => {
  if (!ubigeo || ubigeo.length !== 6) {
    return {
      departamento: '',
      provincia: '',
      distrito: ''
    };
  }

  const depId = ubigeo.substring(0, 2);
  const provId = ubigeo.substring(0, 4);
  const distId = ubigeo;

  const departamento = departamentos.find(dep => dep.id === depId)?.name || '';
  const provincia = provincias.find(prov => prov.id === provId)?.name || '';
  const distrito = distritos.find(dist => dist.id === distId)?.name || '';

  return {
    departamento,
    provincia,
    distrito
  };
};
