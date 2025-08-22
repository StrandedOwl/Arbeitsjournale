API_URL="https://v6.exchangerate-api.com/v6/39a561c40fdcec3eac887838/latest/CHF"
API_KEY="39a561c40fdcec3eac887838"

fetch_exchange_rates() {
    curl -s "$API_URL"
}

convert_currency() {
    amount=$1
    rates=$2

    declare -A currency_names=(
        ["EUR"]="Euro"
        ["USD"]="US-Dollar"
        ["CAD"]="Kanadischer Dollar"
        ["GBP"]="Britisches Pfund"
    )

    EUR=$(echo "$rates" | jq -r '.conversion_rates.EUR')
    USD=$(echo "$rates" | jq -r '.conversion_rates.USD')
    CAD=$(echo "$rates" | jq -r '.conversion_rates.CAD')
    GBP=$(echo "$rates" | jq -r '.conversion_rates.GBP')

    echo "CHF $amount sind:"
    echo "${currency_names["EUR"]} $(bc <<< "scale=2; $amount * $EUR")"
    echo "${currency_names["USD"]} $(bc <<< "scale=2; $amount * $USD")"
    echo "${currency_names["CAD"]} $(bc <<< "scale=2; $amount * $CAD")"
    echo "${currency_names["GBP"]} $(bc <<< "scale=2; $amount * $GBP")"
}

echo "Geben Sie einen Betrag in CHF ein:"
read amount

current_rates=$(fetch_exchange_rates)

echo "Aktuelle Umrechnung:"
convert_currency "$amount" "$current_rates"
