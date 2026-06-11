import { ScrollView } from 'react-native';

import { Chip } from '../../../shared/components';
import { vehicleCategories } from '../data/mockVehicles';

type CategoryChipsProps = {
  selected: string;
  onSelect: (category: string) => void;
};

export function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {vehicleCategories.map((category) => (
        <Chip
          key={category}
          label={category}
          selected={selected === category}
          onPress={() => onSelect(category)}
        />
      ))}
    </ScrollView>
  );
}
