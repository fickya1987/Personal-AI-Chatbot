#!/bin/bash

# Personal AI Chatbot - Test Runner Script
# This script runs all tests and generates a complete test report

echo "================================================="
echo "  Personal AI Chatbot - Complete Test Suite"
echo "================================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Step 1: Check for required files
echo -e "${BLUE}[1/5] Checking required files...${NC}"
if [ -f "index.html" ] && [ -f "script.js" ] && [ -f "style.css" ]; then
    echo -e "${GREEN}✓ All required files present${NC}"
else
    echo -e "${RED}✗ Missing required files${NC}"
    exit 1
fi
echo ""

# Step 2: Validate JavaScript syntax
echo -e "${BLUE}[2/5] Validating JavaScript syntax...${NC}"
if node -c script.js 2>/dev/null; then
    echo -e "${GREEN}✓ JavaScript syntax is valid${NC}"
else
    echo -e "${RED}✗ JavaScript has syntax errors${NC}"
    exit 1
fi
echo ""

# Step 3: Run comprehensive test suite
echo -e "${BLUE}[3/5] Running comprehensive test suite...${NC}"
if node test-suite.js; then
    echo -e "${GREEN}✓ All tests completed${NC}"
else
    echo -e "${YELLOW}⚠ Some tests failed or have warnings${NC}"
fi
echo ""

# Step 4: Generate test report
echo -e "${BLUE}[4/5] Generating test report...${NC}"
if [ -f "TEST-REPORT.md" ] && [ -f "test-results.json" ]; then
    echo -e "${GREEN}✓ Test reports generated${NC}"
    echo "  - TEST-REPORT.md (Comprehensive report)"
    echo "  - test-results.json (Machine-readable results)"
else
    echo -e "${YELLOW}⚠ Some reports missing${NC}"
fi
echo ""

# Step 5: Display summary
echo -e "${BLUE}[5/5] Test Summary${NC}"
if [ -f "test-results.json" ]; then
    PASSED=$(grep -o '"passed": [0-9]*' test-results.json | grep -o '[0-9]*')
    WARNINGS=$(grep -o '"warnings": [0-9]*' test-results.json | grep -o '[0-9]*')
    FAILED=$(grep -o '"failed": [0-9]*' test-results.json | grep -o '[0-9]*')

    echo "  Passed:   ${PASSED}"
    echo "  Warnings: ${WARNINGS}"
    echo "  Failed:   ${FAILED}"
    echo ""

    if [ "$FAILED" -eq 0 ]; then
        echo -e "${GREEN}✓ All tests passed!${NC}"
    else
        echo -e "${RED}✗ Some tests failed${NC}"
    fi
fi
echo ""

# Display next steps
echo "================================================="
echo "  Next Steps"
echo "================================================="
echo ""
echo "1. Review the test report:"
echo "   cat TEST-REPORT.md"
echo ""
echo "2. View interactive test results:"
echo "   node start-server.js"
echo "   Then visit: http://localhost:8080/browser-test.html"
echo ""
echo "3. Test the application:"
echo "   Visit: http://localhost:8080/"
echo ""
echo "4. Configure API Key (Required):"
echo "   Edit script.js and add your Google Gemini API key"
echo ""
echo "================================================="
