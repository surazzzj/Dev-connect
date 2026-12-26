import { useMemo, useState } from "react";

import StackChip from "./StackChip";
import StackDropdown from "./StackDropdown";
import StackSearch from "./StackSearch";
import stackOptions from "../../../data/stackOptions";

export default function StackSelector({
    selected,
    setSelected,
}) {

    const [search, setSearch] = useState("");

    const filtered = useMemo(() => {

        return stackOptions.filter((tech) =>

            tech
                .toLowerCase()
                .includes(search.toLowerCase()) &&

            !selected.includes(tech)

        );

    }, [search, selected]);

    function addStack(stack) {

        if (selected.length >= 5) return;

        setSelected((prev) => [...prev, stack]);

        setSearch("");

    }

    function removeStack(stack) {

        setSelected((prev) =>
            prev.filter((item) => item !== stack)
        );

    }

    return (

        <div className="mt-6">

            <StackSearch
                value={search}
                onChange={setSearch}
            />

            {
                search && (

                    <StackDropdown
                        technologies={filtered}
                        onSelect={addStack}
                    />

                )
            }

            {

                selected.length > 0 && (

                    <div className="mt-4 flex flex-wrap gap-2">

                        {

                            selected.map((tech) => (

                                <StackChip
                                    key={tech}
                                    name={tech}
                                    onRemove={removeStack}
                                />

                            ))

                        }

                    </div>

                )

            }

            <p className="mt-3 text-xs text-white/40">

                {selected.length}/5 technologies selected

            </p>

        </div>

    );

}