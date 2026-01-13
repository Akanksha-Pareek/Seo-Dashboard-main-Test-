#!/bin/bash
# This script helps identify which components need conversion
echo "Components to convert to standalone:"
find src/app/components -name "*.component.ts" | wc -l

