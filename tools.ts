///////////////////////////////////////////////////////////////////////
// tools.ts (The Capabilities) - CJ 12/17/2026
// Will house the deterministic functions the agent can 
// invoke via tool calling
// 
// Sample functions:
// need zod dependencies and import statement
// Start with Product Catalog [Move to catalog.json later] 
// Need to define zod Schemas and arguments AI can pass
// Need Tool Functions
// Registry Map??
///////////////////////////////////////////////////////////////////////

import { z } from "zod";

// --> Mock Product Catalog
const MOCK_CATALOG = [
    {id: "001", name: "Roses", category: "valentines", price: 100, stock: 13 },
    {id: "002", name: "Proteas", category: "exotic", price: 85, stock: 10},
    {id: "003", name: "Hydrangeas", category: "focal", price: 75, stock: 8},
    {id: "004", name: "Tulips", category: "focal", price: 80, stock: 5},
    {id: "005", name: "SunFlowers", category: "single-stem", price: 60, stock: 5}
];

// --> Zod Schemas (define exact arguments the AI can pass here)
export const SearchProductSchema = z.object({
    query: z.string().describe("Keyword or product type to search for"),
    maxPrice: z.number()
    //other arguments
})

//??
const searchForProduct = ({
    ///
}) ; 

export const CheckInventorySchema = z.object({
    // productId. z.string().describe("The unique product id")
})

// -- The deterministic tool functions
export async function searchProducts({ query, maxPrice}: z.infer<typeof SearchProductSchema>) {
    //// implementation
    /// return matchesQuery && matchesPrice

    //
    // return {count: results.length, products: results}
}

//--> Registry Map 
export const toolRegistry = {
    searchProducts: {
        description: "Search the product catalog by keyword and/or max price",
        parameters: SearchProductSchema,
        execute: searchProducts,
    },
    checkInventory: {
        description: "....",
        parameters: CheckInventorySchema,
        execute: checkInventory,
    }
}

