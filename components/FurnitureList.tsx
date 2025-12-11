"use client";

import { useState } from 'react';

import { HousePlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

const furniture = [
    {
        id: "coffee-table",
        name: "Coffee Table",
        modelUrl: "coffee_table.glb"
    },
    {
        id: "kitchen-cabinet",
        name: "Kitchen Cabinet",
        modelUrl: "kitchen_cabinet.glb"
    },
]

const FurnitureList = ({ onClick }: { onClick?: (modelUrl: string) => void }) => {
    const [showFurniture, setShowFurniture] = useState(false);

    return (
        <div className="flex flex-col gap-2">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="outline"
                        onClick={() => setShowFurniture(!showFurniture)}
                    >    
                        <HousePlusIcon />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Add Furniture</p>
                </TooltipContent>
            </Tooltip>

            <div className="flex gap-2">
                {/* Furniture List */}
                <div className="flex flex-col gap-2">
                    {showFurniture && furniture.map(fur => 
                        <Button
                            key={fur.id}
                            onClick={() => onClick?.(fur.modelUrl)}
                        >
                            {fur.name}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FurnitureList